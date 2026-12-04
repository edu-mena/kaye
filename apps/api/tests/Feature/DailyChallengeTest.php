<?php

namespace Tests\Feature;

use App\Models\AccessExamQuestion;
use App\Models\Dataset;
use App\Models\PointEvent;
use App\Models\User;
use App\Ranking\ChallengePoints;
use App\Ranking\DailyChallenge;
use App\Ranking\Pseudonym;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * ADR 0033: the daily challenge is graded on the server and gives its points once, within a daily cap; the
 * pseudonym is only for adults. These are controls against cheating, so each has its failure case.
 */
class DailyChallengeTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        foreach (range(1, 8) as $i) {
            AccessExamQuestion::factory()->create(['slug' => "mat-{$i}", 'status' => 'published', 'answer' => $i % 4, 'options' => ['a', 'b', 'c', 'd']]);
        }
    }

    /**
     * Today's questions of a modality, as the app receives them.
     *
     * @return list<array<string, mixed>>
     */
    private function questions(string $modality = 'math'): array
    {
        $questions = [];
        foreach ($this->getJson("/api/v1/challenges/{$modality}")->assertOk()->collect('questions') as $question) {
            $this->assertIsArray($question);
            $questions[] = array_filter($question, 'is_string', ARRAY_FILTER_USE_KEY);
        }

        return $questions;
    }

    /**
     * @param  list<int|null>  $answers
     * @return TestResponse<\Illuminate\Http\JsonResponse>
     */
    private function answer(array $answers, string $modality = 'math'): TestResponse
    {
        return $this->postJson("/api/v1/challenges/{$modality}/answers", ['day' => DailyChallenge::today(), 'answers' => $answers]);
    }

    /**
     * The right answers of today's math challenge, looked up in the bank as only the server can.
     *
     * @return list<int>
     */
    private function rightAnswers(): array
    {
        return array_map(fn (array $question): int => AccessExamQuestion::query()->where('text', $question['text'])->firstOrFail()->answer, $this->questions());
    }

    public function test_the_questions_go_out_without_their_answers_and_are_graded_on_the_server(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $questions = $this->questions();
        $this->assertCount(DailyChallenge::QUESTIONS, $questions);
        foreach ($questions as $question) {
            $this->assertArrayNotHasKey('answer', $question);
            $this->assertArrayNotHasKey('explanation', $question);
        }

        $right = $this->rightAnswers();
        // Three right, two wrong: only the server's grading counts, never what the device says.
        $answers = [$right[0], $right[1], $right[2], ($right[3] + 1) % 4, null];
        $this->answer($answers)->assertOk()
            ->assertJsonPath('points', 3 * ChallengePoints::RIGHT)
            ->assertJsonPath('results.3.correct', false)
            ->assertJsonPath('results.3.answer', $right[3]);
        $this->assertSame(3 * ChallengePoints::RIGHT, (int) PointEvent::query()->sum('points'));

        // The psychotechnical bank (a dataset) keeps its answer on the server too.
        $synonyms = array_map(fn (int $i): array => ['word' => "w{$i}", 'answer' => "right{$i}", 'wrong' => ['x', 'y', 'z']], range(1, 6));
        Dataset::factory()->create(['slug' => 'psychotech', 'status' => 'published', 'data' => ['synonyms' => ['easy' => $synonyms]]]);
        $psychotech = $this->questions('psychotech');
        $this->assertCount(DailyChallenge::QUESTIONS, $psychotech);
        $answers = [];
        foreach ($psychotech as $question) {
            $this->assertArrayNotHasKey('answer', $question);
            $this->assertIsArray($question['options']);
            $answers[] = (int) array_search('right'.substr(is_string($question['word']) ? $question['word'] : '', 1), $question['options'], true);
        }
        $this->answer($answers, 'psychotech')->assertOk()->assertJsonPath('points', DailyChallenge::QUESTIONS * ChallengePoints::RIGHT);
        $this->getJson('/api/v1/challenges/english')->assertNotFound();
    }

    public function test_a_second_attempt_on_the_same_day_is_refused(): void
    {
        Sanctum::actingAs(User::factory()->create());
        $right = $this->rightAnswers();

        $this->answer([null, null, null, null, null])->assertOk()->assertJsonPath('points', 0);
        $this->answer($right)->assertStatus(409)->assertJsonPath('code', 'already_attempted');

        $this->assertSame(0, (int) PointEvent::query()->sum('points'));
        $this->getJson('/api/v1/challenges/math')->assertJsonPath('attempted', true);
    }

    public function test_giving_points_is_idempotent(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);
        $right = $this->rightAnswers();
        $this->answer($right)->assertOk();

        // Straight to the grading, past the controller's check: the unique key still refuses the same event.
        $this->expectException(\App\Ranking\AlreadyAttempted::class);
        try {
            app(ChallengePoints::class)->grade($user, \App\Enums\Modality::Math, DailyChallenge::today(), [], []);
        } finally {
            $this->assertSame(1, PointEvent::query()->count());
            $this->assertSame(DailyChallenge::QUESTIONS * ChallengePoints::RIGHT, (int) PointEvent::query()->sum('points'));
        }
    }

    public function test_the_daily_cap_is_the_same_with_plus(): void
    {
        $user = User::factory()->plus()->create();
        Sanctum::actingAs($user);
        $today = DailyChallenge::today();
        PointEvent::query()->create(['user_id' => $user->id, 'modality' => 'psychotech', 'points' => ChallengePoints::DAILY_CAP - 30,
            'source' => PointEvent::DAILY_CHALLENGE, 'ref' => "psychotech:{$today}", 'day' => $today]);

        $this->answer($this->rightAnswers())->assertOk()
            ->assertJsonPath('points', 30)
            ->assertJsonPath('capped', true);
        $this->assertSame(ChallengePoints::DAILY_CAP, (int) PointEvent::query()->where('day', $today)->sum('points'));
    }

    public function test_a_repeated_question_is_worth_less(): void
    {
        // A bank of exactly 5: tomorrow brings the same questions back.
        AccessExamQuestion::query()->whereIn('slug', ['mat-6', 'mat-7', 'mat-8'])->delete();
        Sanctum::actingAs(User::factory()->create());
        $this->answer($this->rightAnswers())->assertOk();

        // Half the points for a second sighting, times the streak of one day before.
        $this->travel(1)->days();
        $this->answer($this->rightAnswers())->assertOk()
            ->assertJsonPath('points', (int) round(DailyChallenge::QUESTIONS * ChallengePoints::RIGHT / 2 * 1.04));
    }

    public function test_a_minor_cannot_have_a_pseudonym(): void
    {
        Sanctum::actingAs($minor = User::factory()->minor()->create());
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'jovem_1'])->assertForbidden()->assertJsonPath('code', 'adults_only');

        // Without a birth year the rule fails closed.
        Sanctum::actingAs(User::factory()->create(['birth_year' => null]));
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'jovem_1'])->assertForbidden();

        $this->assertNull($minor->fresh()?->pseudonym);
        $this->assertSame(0, User::query()->whereNotNull('pseudonym')->count());
    }

    public function test_an_adult_picks_a_pseudonym_once_every_30_days(): void
    {
        Sanctum::actingAs(User::factory()->create());
        User::factory()->create(['pseudonym' => 'ocupado']);

        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'ab'])->assertUnprocessable();
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'Super_4dm1n'])->assertUnprocessable()->assertJsonPath('code', 'forbidden');
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'OCUPADO'])->assertUnprocessable()->assertJsonPath('code', 'taken');
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'Leao_do_Kwanza'])->assertOk()->assertJsonPath('pseudonym', 'Leao_do_Kwanza');
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'Outro_nome'])->assertStatus(409)->assertJsonPath('code', 'too_soon');

        $this->travel(Pseudonym::CHANGE_EVERY_DAYS + 1)->days();
        $this->putJson('/api/v1/me/pseudonym', ['pseudonym' => 'Outro_nome'])->assertOk();
    }
}
