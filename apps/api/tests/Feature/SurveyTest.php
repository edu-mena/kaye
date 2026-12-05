<?php

namespace Tests\Feature;

use App\Models\SurveyAnswer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * The in-app questionnaire: answered once per person, only with an account, only with the known answers; the answers
 * leave with the export and go with the account.
 */
class SurveyTest extends TestCase
{
    use RefreshDatabase;

    private const URL = '/api/v1/me/surveys/founders-2026-12';

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private static function answers(array $overrides = []): array
    {
        return [
            'goal' => '  Engenheira de petróleos  ',
            'blockers' => ['money', 'exams'],
            'next' => 'Um Kurso de Física',
            ...$overrides,
        ];
    }

    public function test_a_person_answers_once_and_the_app_knows_it(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->getJson(self::URL)->assertOk()->assertJson(['survey' => 'founders-2026-12', 'answered' => false]);
        $this->postJson(self::URL, self::answers())->assertCreated()->assertJsonPath('answered', true);
        $this->getJson(self::URL)->assertOk()->assertJsonPath('answered', true);
        $this->postJson(self::URL, self::answers())->assertConflict();

        $answer = SurveyAnswer::query()->sole();
        $this->assertSame('Engenheira de petróleos', $answer->goal);
        $this->assertSame(['money', 'exams'], $answer->blockers);
        $this->assertSame('Um Kurso de Física', $answer->next);
    }

    public function test_the_last_question_may_stay_empty(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->postJson(self::URL, self::answers(['next' => '   ']))->assertCreated();

        $this->assertNull(SurveyAnswer::query()->sole()->next);
    }

    public function test_answers_outside_the_rules_are_refused(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->postJson(self::URL, self::answers(['goal' => '']))->assertUnprocessable();
        $this->postJson(self::URL, self::answers(['goal' => str_repeat('a', 201)]))->assertUnprocessable();
        $this->postJson(self::URL, self::answers(['blockers' => []]))->assertUnprocessable();
        $this->postJson(self::URL, self::answers(['blockers' => ['money', 'exams', 'jobs', 'path']]))->assertUnprocessable();
        $this->postJson(self::URL, self::answers(['blockers' => ['money', 'money']]))->assertUnprocessable();
        $this->postJson(self::URL, self::answers(['blockers' => ['fame']]))->assertUnprocessable();
        $this->postJson(self::URL, self::answers(['next' => str_repeat('a', 501)]))->assertUnprocessable();

        $this->assertSame(0, SurveyAnswer::query()->count());
    }

    public function test_an_unknown_questionnaire_does_not_exist(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->getJson('/api/v1/me/surveys/other')->assertNotFound();
        $this->postJson('/api/v1/me/surveys/other', self::answers())->assertNotFound();
    }

    public function test_without_an_account_nothing_is_answered(): void
    {
        $this->getJson(self::URL)->assertUnauthorized();
        $this->postJson(self::URL, self::answers())->assertUnauthorized();

        $this->assertSame(0, SurveyAnswer::query()->count());
    }

    public function test_the_answers_leave_with_the_export_and_go_with_the_account(): void
    {
        $user = User::factory()->create();
        $other = User::factory()->create();
        Sanctum::actingAs($other);
        $this->postJson(self::URL, self::answers())->assertCreated();
        Sanctum::actingAs($user);
        $this->postJson(self::URL, self::answers())->assertCreated();

        $this->getJson('/api/v1/me/export')->assertOk()
            ->assertJsonPath('surveys.0.survey', 'founders-2026-12')
            ->assertJsonPath('surveys.0.goal', 'Engenheira de petróleos')
            ->assertJsonPath('surveys.0.blockers', ['money', 'exams'])
            ->assertJsonCount(1, 'surveys');
        $this->deleteJson('/api/v1/me')->assertNoContent();

        $this->assertSame(0, SurveyAnswer::query()->where('user_id', $user->id)->count());
        $this->assertSame(1, SurveyAnswer::query()->where('user_id', $other->id)->count());
    }
}
