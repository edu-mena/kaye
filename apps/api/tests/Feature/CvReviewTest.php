<?php

namespace Tests\Feature;

use App\Enums\ContentStatus;
use App\Models\Career;
use App\Models\CvReview;
use App\Models\CvSubmission;
use App\Models\Mentor;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * A CV sent to the mentors of a profession (ADR 0030): what the server keeps (never the contact or the links), who
 * reads it (the mentor of that profession, first name only, a minor only with the guardian informed), the first
 * review wins, and the person reads it with the id they were given.
 */
class CvReviewTest extends TestCase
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
     * What the app sends as the CV, with the contact and the links the server must not keep.
     *
     * @param  array<string, mixed>  $override
     * @return array<string, mixed>
     */
    private function cv(array $override = []): array
    {
        return [...[
            'name' => 'Carlos Neto Silva',
            'headline' => 'Enfermeiro',
            'contact' => 'carlos@gmail.com | +244 923 000 000',
            'links' => ['https://linkedin.com/in/carlos'],
            'summary' => 'Dois anos em enfermaria.',
            'experience' => [['id' => 'x1', 'title' => 'Enfermeiro', 'place' => 'Clínica Sagrada Esperança', 'period' => '2024-2026', 'description' => 'Cuidados gerais.']],
            'education' => [],
            'projects' => [],
            'certifications' => [],
            'skills' => ['Triagem'],
            'languages' => ['Português'],
        ], ...$override];
    }

    /**
     * @param  array<string, mixed>  $override
     * @return array<string, mixed>
     */
    private function body(array $override = []): array
    {
        return [...[
            'career' => ['slug' => 'enfermeiro', 'name' => 'Enfermeiro'],
            'locale' => 'pt',
            'candidate' => ['birthYear' => 2000, 'guardianInformed' => false],
            'cv' => $this->cv(),
        ], ...$override];
    }

    /**
     * @param  array<string, mixed>  $candidate
     */
    private function submission(string $career = 'enfermeiro', array $candidate = [], string $status = 'received'): CvSubmission
    {
        return CvSubmission::factory()->create([
            'career_slug' => $career,
            'status' => $status,
            'candidate' => [...['firstName' => 'Carlos', 'birthYear' => 2000, 'guardianInformed' => false], ...$candidate],
        ]);
    }

    public function test_the_server_keeps_the_cv_without_the_contact_the_links_or_the_surname(): void
    {
        $id = $this->postJson('/api/v1/cv-reviews', $this->body())->assertCreated()->json('id');

        $saved = CvSubmission::query()->where('public_id', $id)->firstOrFail();
        $this->assertSame(['firstName' => 'Carlos', 'birthYear' => 2000, 'guardianInformed' => false], $saved->candidate);
        $this->assertSame('Enfermeiro', $saved->career_name);
        $this->assertSame('Clínica Sagrada Esperança', data_get($saved->cv, 'experience.0.place'));
        $stored = json_encode([$saved->candidate, $saved->cv]);
        foreach (['carlos@gmail.com', '923 000 000', 'linkedin', 'Neto', 'Silva', '"id"'] as $dropped) {
            $this->assertStringNotContainsString($dropped, (string) $stored);
        }
        // At rest the CV is encrypted: the raw column does not read as text.
        $this->assertStringNotContainsString('Sagrada', (string) json_encode(DB::table('cv_submissions')->where('id', $saved->id)->first()));
    }

    public function test_a_bad_cv_is_refused(): void
    {
        $nothing = $this->cv(['summary' => '', 'experience' => [], 'education' => [], 'projects' => [], 'skills' => []]);
        foreach ([
            $this->body(['career' => ['slug' => 'Not A Slug', 'name' => 'X']]),
            $this->body(['career' => null]),
            $this->body(['candidate' => ['birthYear' => '2000', 'guardianInformed' => false]]),
            $this->body(['candidate' => ['birthYear' => 2000]]),
            $this->body(['cv' => $nothing]),
            $this->body(['cv' => $this->cv(['summary' => str_repeat('a', 1501)])]),
            $this->body(['cv' => $this->cv(['experience' => array_fill(0, 13, ['title' => 'a'])])]),
            $this->body(['cv' => $this->cv(['experience' => ['not an entry']])]),
            $this->body(['cv' => $this->cv(['skills' => [' ']])]),
            $this->body(['cv' => 'text']),
        ] as $bad) {
            RateLimiter::clear(md5('cv-reviews'.'cv-reviews:127.0.0.1'));
            $this->postJson('/api/v1/cv-reviews', $bad)->assertUnprocessable()->assertJson(['error' => 'invalid']);
        }
        $this->assertDatabaseCount('cv_submissions', 0);
    }

    public function test_sending_is_limited_per_hour(): void
    {
        foreach (range(1, 4) as $ignored) {
            $this->postJson('/api/v1/cv-reviews', $this->body())->assertCreated();
        }
        $this->postJson('/api/v1/cv-reviews', $this->body())->assertStatus(429);
    }

    public function test_the_queue_has_only_waiting_cvs_of_the_mentors_professions_with_no_contact(): void
    {
        $mine = $this->submission();
        $this->submission('engenheiro-civil');
        $this->submission(status: 'reviewed');

        $body = $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/cv-reviews')
            ->assertOk()->assertJsonCount(1)
            ->assertJsonPath('0.id', $mine->public_id)
            ->assertJsonPath('0.firstName', 'Carlos')
            ->assertJsonPath('0.minor', false)
            ->assertJsonMissingPath('0.cv')
            ->getContent();
        $this->assertStringNotContainsString('birthYear', (string) $body);

        $this->getJson("/api/v1/me/mentor/cv-reviews/{$mine->public_id}")
            ->assertOk()->assertJsonPath('cv.experience.0.place', 'Clínica Sagrada Esperança')
            ->assertJsonMissingPath('candidate');
    }

    public function test_a_minor_only_reaches_the_queue_with_the_guardian_informed(): void
    {
        $year = now()->year - 16;
        $without = $this->submission(candidate: ['birthYear' => $year]);
        $with = $this->submission(candidate: ['birthYear' => $year, 'guardianInformed' => true]);
        $unknown = $this->submission(candidate: ['birthYear' => null, 'guardianInformed' => false]);

        $this->actingAs($this->mentorUser)->getJson('/api/v1/me/mentor/cv-reviews')
            ->assertJsonCount(1)->assertJsonPath('0.id', $with->public_id)->assertJsonPath('0.minor', true);
        foreach ([$without, $unknown] as $hidden) {
            $this->getJson("/api/v1/me/mentor/cv-reviews/{$hidden->public_id}")->assertNotFound();
            $this->postJson("/api/v1/me/mentor/cv-reviews/{$hidden->public_id}", ['score' => 3, 'comment' => str_repeat('a', 30)])->assertNotFound();
        }
    }

    public function test_only_the_mentors_own_professions_and_only_mentors(): void
    {
        $other = $this->submission('engenheiro-civil');
        $mine = $this->submission();
        $review = ['score' => 3, 'comment' => str_repeat('a', 30)];

        $this->getJson('/api/v1/me/mentor/cv-reviews')->assertUnauthorized();
        $this->actingAs(User::factory()->create())->getJson('/api/v1/me/mentor/cv-reviews')->assertForbidden();
        $this->postJson("/api/v1/me/mentor/cv-reviews/{$mine->public_id}", $review)->assertForbidden();

        $this->actingAs($this->mentorUser)->getJson("/api/v1/me/mentor/cv-reviews/{$other->public_id}")->assertNotFound();
        $this->postJson("/api/v1/me/mentor/cv-reviews/{$other->public_id}", $review)->assertNotFound();
        $this->assertSame('received', $other->refresh()->status);

        $this->mentor->update(['status' => ContentStatus::Draft]);
        $this->actingAs($this->mentorUser->refresh())->getJson('/api/v1/me/mentor/cv-reviews')->assertForbidden();
    }

    public function test_a_review_is_saved_marks_the_cv_and_is_logged_without_its_content(): void
    {
        $submission = $this->submission();
        $comment = 'O resumo é claro; põe números nos resultados da experiência.';

        $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/cv-reviews/{$submission->public_id}", ['score' => 4, 'comment' => " {$comment} "])
            ->assertCreated()->assertJsonPath('id', $submission->public_id);

        $saved = $submission->refresh();
        $this->assertSame(['reviewed', $this->mentorUser->id], [$saved->status, $saved->reviewed_by]);
        $this->assertSame([4, $comment, 'Ana Costa', 'Enfermeira'], [$saved->review?->score, $saved->review?->comment, $saved->review?->mentor_name, $saved->review?->mentor_role]);
        $this->getJson('/api/v1/me/mentor/cv-reviews')->assertJsonCount(0);

        $log = Activity::query()->where('event', 'cv_reviewed')->firstOrFail();
        $this->assertSame('mentor', $log->log_name);
        $this->assertStringNotContainsString('números', (string) json_encode($log->properties));
    }

    public function test_a_bad_review_is_refused_and_changes_nothing(): void
    {
        $submission = $this->submission();

        foreach ([['score' => 0, 'comment' => str_repeat('a', 30)], ['score' => 6, 'comment' => str_repeat('a', 30)],
            ['score' => 3, 'comment' => 'curto'], ['score' => 3], ['comment' => str_repeat('a', 30)]] as $body) {
            $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/cv-reviews/{$submission->public_id}", $body)->assertUnprocessable();
        }
        $this->assertSame('received', $submission->refresh()->status);
        $this->assertDatabaseCount('cv_reviews', 0);
    }

    public function test_the_first_review_wins(): void
    {
        $submission = $this->submission();
        $second = User::factory()->create();
        $other = Mentor::factory()->create(['status' => ContentStatus::Published]);
        $other->accounts()->attach($second->getKey());
        $other->careers()->attach($this->mentor->careers()->first()?->getKey());
        $body = ['score' => 5, 'comment' => str_repeat('b', 30)];

        $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/cv-reviews/{$submission->public_id}", $body)->assertCreated();
        $this->actingAs($second)->postJson("/api/v1/me/mentor/cv-reviews/{$submission->public_id}", $body)->assertNotFound();

        $this->assertDatabaseCount('cv_reviews', 1);
        $this->assertSame('Ana Costa', $submission->refresh()->review?->mentor_name);
    }

    public function test_the_person_reads_the_review_with_their_id_and_nothing_of_the_cv(): void
    {
        $submission = $this->submission();

        $this->getJson("/api/v1/cv-reviews/{$submission->public_id}")->assertOk()->assertExactJson(['status' => 'pending', 'review' => null]);

        CvReview::factory()->create(['cv_submission_id' => $submission->id, 'mentor_name' => 'Ana Costa', 'mentor_role' => 'Enfermeira', 'score' => 5, 'comment' => 'Muito bem.']);
        $body = $this->getJson("/api/v1/cv-reviews/{$submission->public_id}")->assertOk()
            ->assertJsonPath('status', 'reviewed')->assertJsonPath('review.score', 5)->assertJsonPath('review.mentor.name', 'Ana Costa')
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow')->getContent();
        $this->assertStringNotContainsString('Sagrada', (string) $body);

        $this->getJson('/api/v1/cv-reviews/naoexiste')->assertNotFound()->assertJson(['error' => 'not_found']);
    }

    public function test_the_review_goes_with_the_cv_and_keeps_the_mentors_name_after_they_leave(): void
    {
        $submission = $this->submission();
        $this->actingAs($this->mentorUser)->postJson("/api/v1/me/mentor/cv-reviews/{$submission->public_id}", ['score' => 4, 'comment' => str_repeat('c', 30)])->assertCreated();

        $this->mentor->forceDelete();
        $review = $submission->refresh()->review;
        $this->assertNull($review?->mentor_id);
        $this->assertSame('Ana Costa', $review?->mentor_name);

        $submission->delete();
        $this->assertDatabaseCount('cv_reviews', 0);
    }

    public function test_cvs_older_than_twelve_months_are_pruned(): void
    {
        $old = $this->submission();
        $old->forceFill(['created_at' => now()->subMonths(13)])->save();
        $recent = $this->submission();

        Artisan::call('model:prune', ['--model' => [CvSubmission::class]]);

        $this->assertNull(CvSubmission::query()->find($old->id));
        $this->assertNotNull(CvSubmission::query()->find($recent->id));
    }
}
