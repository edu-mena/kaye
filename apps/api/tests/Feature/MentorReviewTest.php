<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Models\Career;
use App\Models\Interview;
use App\Models\InterviewReview;
use App\Models\Mentor;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * A mentor reviews interview practices (ADR 0030): the queue is the mentor's professions only, shows no contact,
 * keeps minors without a guardian out, the first review wins, and the person reads it with the id they were given.
 */
class MentorReviewTest extends TestCase
{
    use RefreshDatabase;

    private User $mentorUser;

    private Mentor $mentor;

    protected function setUp(): void
    {
        parent::setUp();
        $this->mentorUser = User::factory()->create();
        $this->mentor = Mentor::factory()->create(['status' => ContentStatus::Published, 'name' => 'Ana Costa', 'role' => 'Enfermeira']);
        $this->mentor->accounts()->attach($this->mentorUser->getKey());
        $this->mentor->careers()->attach(Career::factory()->create(['slug' => 'enfermeiro', 'status' => ContentStatus::Published]));
    }

    /**
     * @param  array<string, mixed>  $candidate
     */
    private function interview(string $career = 'enfermeiro', array $candidate = [], string $status = 'received'): Interview
    {
        return Interview::factory()->create([
            'career_slug' => $career,
            'career_name' => ucfirst($career),
            'status' => $status,
            'candidate' => [...[
                'name' => 'Carlos Neto Silva', 'birthYear' => 2000, 'contact' => 'carlos@gmail.com',
                'province' => 'Huíla', 'guardianInformed' => false,
            ], ...$candidate],
        ]);
    }

    public function test_the_queue_has_only_waiting_practices_of_the_mentors_professions(): void
    {
        $mine = $this->interview();
        $this->interview('engenheiro-civil');
        $this->interview('enfermeiro', status: 'reviewed');

        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/reviews')
            ->assertOk()
            ->assertJsonCount(1)
            ->assertJsonPath('0.id', $mine->public_id)
            ->assertJsonPath('0.career.slug', 'enfermeiro')
            ->assertJsonPath('0.firstName', 'Carlos')
            ->assertJsonPath('0.minor', false);
    }

    public function test_a_mentor_never_sees_the_contact_birth_year_or_province(): void
    {
        $interview = $this->interview();

        $body = $this->actingAs($this->mentorUser)->getJson("/api/v1/me/mentor/reviews/{$interview->public_id}")
            ->assertOk()
            ->assertJsonPath('answers.0.answer', 'Olá')
            ->getContent();

        foreach (['carlos@gmail.com', 'Huíla', '2000', 'Neto', 'candidate', 'guardianInformed'] as $secret) {
            $this->assertStringNotContainsString($secret, (string) $body);
        }
    }

    public function test_a_minor_only_reaches_the_queue_with_the_guardian_informed(): void
    {
        $year = now()->year - 16;
        $without = $this->interview(candidate: ['birthYear' => $year, 'guardianInformed' => false]);
        $with = $this->interview(candidate: ['birthYear' => $year, 'guardianInformed' => true]);
        $unknownAge = $this->interview(candidate: ['birthYear' => null, 'guardianInformed' => false]);

        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/reviews')
            ->assertJsonCount(1)->assertJsonPath('0.id', $with->public_id)->assertJsonPath('0.minor', true);
        $this->getJson("/api/v1/me/mentor/reviews/{$without->public_id}")->assertNotFound();
        $this->getJson("/api/v1/me/mentor/reviews/{$unknownAge->public_id}")->assertNotFound();
        $this->postJson("/api/v1/me/mentor/reviews/{$without->public_id}", ['score' => 3, 'comment' => str_repeat('a', 30)])->assertNotFound();
    }

    public function test_only_the_mentors_own_professions_can_be_opened_or_reviewed(): void
    {
        $other = $this->interview('engenheiro-civil');

        $this->actingAs($this->mentorUser)->getJson("/api/v1/me/mentor/reviews/{$other->public_id}")->assertNotFound();
        $this->postJson("/api/v1/me/mentor/reviews/{$other->public_id}", ['score' => 3, 'comment' => str_repeat('a', 30)])->assertNotFound();
        $this->assertSame('received', $other->fresh()?->status);
    }

    public function test_only_a_mentor_reaches_the_queue(): void
    {
        $interview = $this->interview();

        $this->getJson('/api/v1/me/mentor/reviews')->assertUnauthorized();
        $this->actingAs(User::factory()->create())->getJson('/api/v1/me/mentor/reviews')->assertForbidden();
        $this->postJson("/api/v1/me/mentor/reviews/{$interview->public_id}", ['score' => 3, 'comment' => str_repeat('a', 30)])->assertForbidden();
        $this->assertNull($interview->fresh()?->review);

        $this->mentor->update(['status' => ContentStatus::Draft]);
        $this->actingAs($this->mentorUser->refresh())->getJson('/api/v1/me/mentor/reviews')->assertForbidden();
    }

    public function test_a_review_is_saved_marks_the_practice_and_is_logged_without_its_content(): void
    {
        $interview = $this->interview();
        $comment = 'Respondeste com calma e com exemplos; trabalha a pergunta sobre o salário.';

        $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/reviews/{$interview->public_id}", ['score' => 4, 'comment' => " {$comment} "])
            ->assertCreated()->assertJsonPath('id', $interview->public_id);

        $saved = $interview->refresh();
        $this->assertSame('reviewed', $saved->status);
        $this->assertSame($this->mentorUser->id, $saved->reviewed_by);
        $review = $saved->review;
        $this->assertSame([4, $comment, 'Ana Costa', 'Enfermeira'], [$review?->score, $review?->comment, $review?->mentor_name, $review?->mentor_role]);
        $this->getJson('/api/v1/me/mentor/reviews')->assertJsonCount(0);

        $log = Activity::query()->where('event', 'interview_reviewed')->firstOrFail();
        $this->assertSame('mentor', $log->log_name);
        $this->assertStringNotContainsString('exemplos', (string) json_encode($log->properties));
    }

    public function test_a_bad_review_is_refused_and_changes_nothing(): void
    {
        $interview = $this->interview();
        $url = "/api/v1/me/mentor/reviews/{$interview->public_id}";

        foreach ([
            ['score' => 0, 'comment' => str_repeat('a', 30)],
            ['score' => 6, 'comment' => str_repeat('a', 30)],
            ['score' => 3, 'comment' => 'curto'],
            ['score' => 3, 'comment' => str_repeat('a', InterviewReview::MAX_COMMENT + 1)],
            ['comment' => str_repeat('a', 30)],
            ['score' => 3],
        ] as $body) {
            $this->actingAs($this->mentorUser)->postJson($url, $body)->assertUnprocessable();
        }
        $this->assertSame('received', $interview->fresh()?->status);
        $this->assertDatabaseCount('interview_reviews', 0);
    }

    public function test_the_first_review_wins(): void
    {
        $interview = $this->interview();
        $second = User::factory()->create();
        $other = Mentor::factory()->create(['status' => ContentStatus::Published]);
        $other->accounts()->attach($second->getKey());
        $other->careers()->attach($this->mentor->careers()->first()?->getKey());
        $body = ['score' => 5, 'comment' => str_repeat('b', 30)];

        $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/reviews/{$interview->public_id}", $body)->assertCreated();
        // It left the queue, so the second mentor no longer finds it; a late post cannot overwrite the first.
        $this->actingAs($second)->postJson("/api/v1/me/mentor/reviews/{$interview->public_id}", $body)->assertNotFound();

        $this->assertDatabaseCount('interview_reviews', 1);
        $this->assertSame($this->mentor->name, $interview->fresh()?->review?->mentor_name);
    }

    public function test_the_person_reads_the_review_with_their_id_and_nothing_of_the_candidate(): void
    {
        $interview = $this->interview();

        $this->getJson("/api/v1/interviews/{$interview->public_id}/review")->assertOk()->assertExactJson(['status' => 'pending', 'review' => null]);

        InterviewReview::factory()->create(['interview_id' => $interview->id, 'mentor_name' => 'Ana Costa', 'mentor_role' => 'Enfermeira', 'score' => 5, 'comment' => 'Muito bem.']);
        $body = $this->getJson("/api/v1/interviews/{$interview->public_id}/review")->assertOk()
            ->assertJsonPath('status', 'reviewed')
            ->assertJsonPath('review.score', 5)
            ->assertJsonPath('review.mentor.name', 'Ana Costa')
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow')
            ->getContent();
        $this->assertStringNotContainsString('carlos@gmail.com', (string) $body);

        $this->getJson('/api/v1/interviews/naoexiste/review')->assertNotFound()->assertJson(['error' => 'not_found']);
    }

    public function test_the_review_goes_with_the_interview(): void
    {
        $interview = $this->interview();
        InterviewReview::factory()->create(['interview_id' => $interview->id]);

        $interview->delete();

        $this->assertDatabaseCount('interview_reviews', 0);
    }

    public function test_the_review_keeps_the_mentors_name_after_they_leave(): void
    {
        $interview = $this->interview();
        $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/reviews/{$interview->public_id}", ['score' => 4, 'comment' => str_repeat('c', 30)])->assertCreated();

        $this->mentor->forceDelete();

        $review = $interview->fresh()?->review;
        $this->assertNull($review?->mentor_id);
        $this->assertSame('Ana Costa', $review?->mentor_name);
    }
}
