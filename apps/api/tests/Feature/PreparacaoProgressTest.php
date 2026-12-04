<?php

namespace Tests\Feature;

use App\Models\PrepCompletion;
use App\Models\User;
use App\Support\Accounts;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * ADR 0033: the Preparação on the account. Without Plus, once the Plus is charged, one topic a day (enforced here),
 * apart from the Kursos' count; with the Plus not charged, everything is open.
 */
class PreparacaoProgressTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['kaye.plus.charging' => true]);
    }

    /** @return TestResponse<\Illuminate\Http\JsonResponse> */
    private function complete(string $topic, ?string $day = null, string $subject = 'matematica-engenharia'): TestResponse
    {
        return $this->postJson("/api/v1/preparacao/{$subject}/topics/{$topic}/complete", ['day' => $day ?? now()->toDateString(), 'score' => 0.8]);
    }

    public function test_a_second_topic_on_the_same_day_is_refused_for_a_free_account(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->complete('t01')->assertOk();
        $this->complete('t01')->assertOk();
        $this->complete('t02')->assertStatus(409)
            ->assertJsonPath('code', 'daily_limit')
            ->assertJsonPath('opensOn', now()->addDay()->toDateString());
        $this->getJson('/api/v1/preparacao/progress')->assertOk()
            ->assertJsonCount(1, 'completions')
            ->assertJsonPath('completions.0.topic', 't01')
            ->assertJsonPath('completions.0.score', 0.8);
    }

    public function test_a_minor_follows_the_same_limit_even_with_plus(): void
    {
        Sanctum::actingAs(User::factory()->minor()->create(['plus_until' => now()->addMonth()]));

        $this->complete('t01')->assertOk();
        $this->complete('t02')->assertStatus(409);
    }

    public function test_plus_has_no_limit_and_neither_has_anyone_while_the_plus_is_not_charged(): void
    {
        Sanctum::actingAs(User::factory()->create(['plus_until' => now()->addMonth()]));
        $this->complete('t01')->assertOk();
        $this->complete('t02')->assertOk();

        config(['kaye.plus.charging' => false]);
        Sanctum::actingAs(User::factory()->create());
        $this->complete('t01')->assertOk();
        $this->complete('t02')->assertOk();
    }

    public function test_the_next_day_opens_another_topic_but_an_old_day_does_not(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->complete('t01', now()->subDay()->toDateString())->assertOk();
        $this->complete('t02')->assertOk();
        $this->complete('t03', now()->subDay()->toDateString())->assertUnprocessable();
    }

    public function test_without_a_session_it_is_401_and_unknown_subjects_topics_or_days_are_refused(): void
    {
        $this->complete('t01')->assertUnauthorized();

        Sanctum::actingAs(User::factory()->create());
        $this->complete('t01', now()->addDays(5)->toDateString())->assertUnprocessable();
        $this->complete('t01', subject: 'direito')->assertNotFound();
        $this->complete('anything')->assertNotFound();
        $this->assertSame(0, PrepCompletion::query()->count());
    }

    public function test_the_export_has_them_and_deleting_the_account_removes_them(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);
        $this->complete('t01')->assertOk();

        $this->getJson('/api/v1/me/export')->assertOk()->assertJsonPath('prepCompletions.0.topic', 't01');

        app(Accounts::class)->delete($user);
        $this->assertSame(0, PrepCompletion::query()->count());
    }
}
