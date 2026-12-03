<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Filament\Resources\Reviews\Pages\ListCvReviews;
use App\Filament\Resources\Reviews\Pages\ListInterviewReviews;
use App\Models\Career;
use App\Models\CvReview;
use App\Models\CvSubmission;
use App\Models\Interview;
use App\Models\InterviewReview;
use App\Models\Mentor;
use App\Models\User;
use App\Support\CommentFilter;
use Filament\Actions\Testing\TestAction;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * The moderation of the mentors' reviews (ADR 0030): the automatic filter on what a mentor writes, the reviews of a
 * minor's work held until the team approves them, and the team taking a review back so another mentor does it.
 */
class ReviewModerationTest extends TestCase
{
    use RefreshDatabase;

    private User $mentorUser;

    protected function setUp(): void
    {
        parent::setUp();
        $this->mentorUser = User::factory()->create();
        $mentor = Mentor::factory()->create(['status' => ContentStatus::Published, 'name' => 'Ana Costa', 'role' => 'Enfermeira']);
        $mentor->accounts()->attach($this->mentorUser->getKey());
        $mentor->careers()->attach(Career::factory()->create(['slug' => 'enfermeiro', 'status' => ContentStatus::Published]));
    }

    private function interview(bool $minor = false): Interview
    {
        return Interview::factory()->create([
            'career_slug' => 'enfermeiro',
            'career_name' => 'Enfermeiro',
            'candidate' => ['name' => 'Joana Kiala', 'birthYear' => $minor ? now()->year - 16 : 2000, 'contact' => 'j@gmail.com', 'guardianInformed' => true],
        ]);
    }

    private function cv(bool $minor = false): CvSubmission
    {
        return CvSubmission::factory()->create([
            'career_slug' => 'enfermeiro',
            'candidate' => ['firstName' => 'Joana', 'birthYear' => $minor ? now()->year - 16 : 2000, 'guardianInformed' => true],
        ]);
    }

    private function review(string $url, string $comment = 'Boa estrutura; dá um exemplo concreto da tua experiência.'): void
    {
        $this->actingAs($this->mentorUser)->postJson($url, ['score' => 4, 'comment' => $comment]);
    }

    public function test_the_review_of_a_minors_work_is_held_and_an_adults_is_visible(): void
    {
        $minorInterview = $this->interview(minor: true);
        $adultInterview = $this->interview();
        $minorCv = $this->cv(minor: true);
        $adultCv = $this->cv();

        $this->review("/api/v1/me/mentor/reviews/{$minorInterview->public_id}");
        $this->review("/api/v1/me/mentor/reviews/{$adultInterview->public_id}");
        $this->review("/api/v1/me/mentor/cv-reviews/{$minorCv->public_id}");
        $this->review("/api/v1/me/mentor/cv-reviews/{$adultCv->public_id}");

        $this->assertSame('held', $minorInterview->refresh()->review?->moderation);
        $this->assertSame('visible', $adultInterview->refresh()->review?->moderation);
        $this->assertSame('held', $minorCv->refresh()->review?->moderation);
        $this->assertSame('visible', $adultCv->refresh()->review?->moderation);
    }

    public function test_the_person_does_not_see_a_held_review_until_it_is_approved(): void
    {
        $interview = $this->interview(minor: true);
        $cv = $this->cv(minor: true);
        $this->review("/api/v1/me/mentor/reviews/{$interview->public_id}", 'Um comentário que ainda ninguém da equipa leu.');
        $this->review("/api/v1/me/mentor/cv-reviews/{$cv->public_id}", 'Um comentário que ainda ninguém da equipa leu.');

        foreach (["/api/v1/interviews/{$interview->public_id}/review", "/api/v1/cv-reviews/{$cv->public_id}"] as $url) {
            $body = $this->getJson($url)->assertOk()->assertExactJson(['status' => 'pending', 'review' => null])->getContent();
            $this->assertStringNotContainsString('ninguém', (string) $body);
        }

        $interview->review?->update(['moderation' => 'visible']);
        $this->getJson("/api/v1/interviews/{$interview->public_id}/review")->assertJsonPath('status', 'reviewed');
    }

    public function test_a_review_with_a_contact_a_link_or_swearing_is_refused_and_changes_nothing(): void
    {
        $interview = $this->interview();
        $cv = $this->cv();

        foreach ([
            'email' => 'Escreve-me para ana.costa@gmail.com e vejo o teu CV.',
            'link' => 'Vê o meu site www.anacosta.com para mais dicas.',
            'phone' => 'Liga-me para o 923 456 789 e falamos disto.',
            'swearing' => 'Isto está uma merda, tens de refazer tudo isto.',
        ] as $reason => $comment) {
            foreach (["/api/v1/me/mentor/reviews/{$interview->public_id}", "/api/v1/me/mentor/cv-reviews/{$cv->public_id}"] as $url) {
                $this->actingAs($this->mentorUser)->postJson($url, ['score' => 3, 'comment' => $comment])
                    ->assertUnprocessable()->assertJson(['error' => 'comment_refused', 'reason' => $reason]);
            }
        }
        $this->assertSame(['received', 'received'], [$interview->refresh()->status, $cv->refresh()->status]);
        $this->assertDatabaseCount('interview_reviews', 0);
        $this->assertDatabaseCount('cv_reviews', 0);
    }

    public function test_a_range_of_years_is_not_taken_for_a_phone_number(): void
    {
        $this->assertNull(CommentFilter::refusal('Na experiência de 2024-2026 põe o resultado, e em 2022 a 2024 também.', 2000));
        // A phone hidden next to a range is still caught.
        $this->assertSame('phone', CommentFilter::refusal('Em 2024-2026 liga 923 456 789', 2000));
        $this->assertSame('too_long', CommentFilter::refusal(str_repeat('a', 2001), 2000));
        $this->assertSame('too_long', CommentFilter::refusal(str_repeat('a', 501)));
    }

    /**
     * @return array{User, InterviewReview, Interview}
     */
    private function heldInterviewReview(): array
    {
        $interview = $this->interview(minor: true);
        $this->review("/api/v1/me/mentor/reviews/{$interview->public_id}");
        $review = $interview->refresh()->review;
        $this->assertInstanceOf(InterviewReview::class, $review);
        $admin = User::factory()->admin()->create(['email' => 'boss@kaye.test']);
        config(['kaye.admin_emails' => ['boss@kaye.test']]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        // The API calls of the mentor leave `sanctum` as the default guard; the panel signs in with `web`.
        $this->actingAs($admin, 'web');

        return [$admin, $review, $interview];
    }

    public function test_the_team_reads_a_held_review_and_approves_it(): void
    {
        [$admin, $review, $interview] = $this->heldInterviewReview();

        Livewire::test(ListInterviewReviews::class)
            ->assertCanSeeTableRecords([$review])
            ->assertSee('Menor')->assertSee('À espera')
            ->callAction(TestAction::make('open')->table($review))
            ->callAction(TestAction::make('approve')->table($review));

        $review->refresh();
        $this->assertSame(['visible', $admin->id], [$review->moderation, $review->moderated_by]);
        $this->assertNotNull(Activity::query()->where('event', 'review_opened')->first());
        $this->assertNotNull(Activity::query()->where('event', 'review_approved')->first());
        $this->getJson("/api/v1/interviews/{$interview->public_id}/review")->assertJsonPath('status', 'reviewed');
    }

    public function test_taking_a_review_back_deletes_it_and_puts_the_work_in_the_queue_again(): void
    {
        [, $review, $interview] = $this->heldInterviewReview();

        Livewire::test(ListInterviewReviews::class)->callAction(TestAction::make('remove')->table($review));

        $this->assertDatabaseCount('interview_reviews', 0);
        $this->assertSame(['received', null], [$interview->refresh()->status, $interview->reviewed_by]);
        $log = Activity::query()->where('event', 'review_removed')->firstOrFail();
        $this->assertStringNotContainsString('exemplo', (string) json_encode($log->properties));
        $this->getJson("/api/v1/interviews/{$interview->public_id}/review")->assertJsonPath('status', 'pending');
        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/reviews')->assertJsonCount(1);
    }

    public function test_the_team_reads_and_moderates_cv_reviews_too(): void
    {
        $cv = $this->cv(minor: true);
        $this->review("/api/v1/me/mentor/cv-reviews/{$cv->public_id}");
        $review = $cv->refresh()->review;
        $this->assertInstanceOf(CvReview::class, $review);
        config(['kaye.admin_emails' => ['boss@kaye.test']]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs(User::factory()->admin()->create(['email' => 'boss@kaye.test']), 'web');

        Livewire::test(ListCvReviews::class)->assertCanSeeTableRecords([$review])
            ->callAction(TestAction::make('open')->table($review))
            ->callAction(TestAction::make('approve')->table($review));
        $this->assertSame('visible', $review->refresh()->moderation);

        Livewire::test(ListCvReviews::class)->filterTable('moderation', 'visible')->callAction(TestAction::make('remove')->table($review));
        $this->assertDatabaseCount('cv_reviews', 0);
        $this->assertSame('received', $cv->refresh()->status);
    }

    public function test_the_review_pages_are_closed_to_the_editor_and_the_reviewer(): void
    {
        $interview = $this->interview(minor: true);
        $this->review("/api/v1/me/mentor/reviews/{$interview->public_id}");
        Filament::setCurrentPanel(Filament::getPanel('admin'));

        foreach ([User::factory()->editor()->create(['email' => 'e@kaye.test']), User::factory()->reviewer()->create(['email' => 'r@kaye.test'])] as $staff) {
            config(['kaye.admin_emails' => ['e@kaye.test', 'r@kaye.test']]);
            $this->actingAs($staff, 'web');
            Livewire::test(ListInterviewReviews::class)->assertForbidden();
            Livewire::test(ListCvReviews::class)->assertForbidden();
        }
    }

    public function test_only_who_sees_personal_data_moderates_the_reviews(): void
    {
        $interview = $this->interview(minor: true);
        $this->review("/api/v1/me/mentor/reviews/{$interview->public_id}");

        foreach ([User::factory()->editor()->create(), User::factory()->reviewer()->create(), User::factory()->create(), $this->mentorUser] as $other) {
            $this->assertFalse($other->can('viewAny', InterviewReview::class));
            $this->assertFalse($other->can('viewAny', CvReview::class));
        }
        $this->assertTrue(User::factory()->admin()->create()->can('viewAny', InterviewReview::class));
    }
}
