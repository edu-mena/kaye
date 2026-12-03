<?php

namespace Tests\Feature;

use App\Filament\Resources\Reviews\Pages\ListCvReviews;
use App\Filament\Resources\Reviews\Pages\ListInterviewReviews;
use App\Models\CvReview;
use App\Models\Interview;
use App\Models\InterviewReview;
use App\Models\User;
use Filament\Actions\Testing\TestAction;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

/**
 * Reporting a mentor's review (ADR 0030): the person who got it, with the id they were given, once; the review is
 * held at once and the team sees why, then shows it again or takes it back.
 */
class ReviewReportTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_person_reports_an_interview_review_and_it_leaves_the_app_at_once(): void
    {
        $review = InterviewReview::factory()->create(['comment' => 'Fala comigo fora daqui que eu ajudo-te melhor.']);
        $id = $review->interview?->public_id;
        $this->getJson("/api/v1/interviews/{$id}/review")->assertJsonPath('status', 'reviewed');

        $this->postJson("/api/v1/interviews/{$id}/review/report", ['reason' => 'contact', 'text' => ' Quer falar fora do Kayé. '])
            ->assertStatus(202)->assertJson(['status' => 'reported']);

        $review->refresh();
        $this->assertSame([InterviewReview::HELD, 'contact', 'Quer falar fora do Kayé.'], [$review->moderation, $review->report_reason, $review->report_text]);
        $this->assertNotNull($review->reported_at);
        $this->getJson("/api/v1/interviews/{$id}/review")->assertExactJson(['status' => 'pending', 'review' => null]);
    }

    public function test_a_cv_review_is_reported_the_same_way_and_only_the_first_report_counts(): void
    {
        $review = CvReview::factory()->create();
        $id = $review->cvSubmission?->public_id;

        $this->postJson("/api/v1/cv-reviews/{$id}/report", ['reason' => 'offensive'])->assertStatus(202);
        $this->postJson("/api/v1/cv-reviews/{$id}/report", ['reason' => 'other', 'text' => 'Outra vez.'])->assertStatus(202);

        $review->refresh();
        $this->assertSame([CvReview::HELD, 'offensive', null], [$review->moderation, $review->report_reason, $review->report_text]);
    }

    public function test_a_bad_report_or_an_unknown_id_changes_nothing(): void
    {
        $review = InterviewReview::factory()->create();
        $id = $review->interview?->public_id;

        $this->postJson("/api/v1/interviews/{$id}/review/report", ['reason' => 'boring'])->assertUnprocessable();
        $this->postJson("/api/v1/interviews/{$id}/review/report", ['reason' => 'other', 'text' => str_repeat('a', 301)])->assertUnprocessable();
        $this->postJson('/api/v1/interviews/naoexiste/review/report', ['reason' => 'other'])->assertNotFound();
        $pending = Interview::factory()->create();
        $this->postJson("/api/v1/interviews/{$pending->public_id}/review/report", ['reason' => 'other'])->assertNotFound();

        $this->assertNull($review->refresh()->reported_at);
        $this->assertSame(InterviewReview::VISIBLE, $review->moderation);
    }

    public function test_reports_are_limited_per_hour(): void
    {
        $id = InterviewReview::factory()->create()->interview?->public_id;
        foreach (range(1, 10) as $ignored) {
            $this->postJson("/api/v1/interviews/{$id}/review/report", ['reason' => 'other']);
        }
        $this->postJson("/api/v1/interviews/{$id}/review/report", ['reason' => 'other'])->assertStatus(429);
    }

    public function test_the_team_sees_the_reported_ones_with_why_and_shows_one_again(): void
    {
        $reported = InterviewReview::factory()->create(['moderation' => InterviewReview::HELD, 'report_reason' => 'wrong', 'report_text' => 'Não leu as minhas respostas.', 'reported_at' => now()]);
        $other = InterviewReview::factory()->create(['moderation' => InterviewReview::HELD]);
        config(['kaye.admin_emails' => ['boss@kaye.test']]);
        Filament::setCurrentPanel(Filament::getPanel('admin'));
        $this->actingAs(User::factory()->admin()->create(['email' => 'boss@kaye.test']), 'web');

        Livewire::test(ListInterviewReviews::class)->filterTable('reported', true)
            ->assertCanSeeTableRecords([$reported])->assertCanNotSeeTableRecords([$other])
            ->assertSee('Errada ou inútil')
            ->callAction(TestAction::make('approve')->table($reported));

        $this->assertSame(InterviewReview::VISIBLE, $reported->refresh()->moderation);
        $this->assertNotNull($reported->reported_at);
        Livewire::test(ListCvReviews::class)->assertSuccessful();
    }
}
