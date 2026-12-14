<?php

namespace Tests\Feature;

use App\Models\User;
use DateTimeInterface;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/** What the apps may unlock (ADR 0036): `GET /access` for anyone, `plus` and `charging` in `GET /me`. */
class AccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_anyone_can_ask_whether_the_plus_is_being_charged(): void
    {
        $this->getJson('/api/v1/access')->assertOk()->assertExactJson(['charging' => false]);

        Config::set('kaye.plus.charging', true);

        $this->getJson('/api/v1/access')->assertOk()->assertExactJson(['charging' => true]);
    }

    public function test_an_adult_with_plus_is_told_until_when(): void
    {
        Config::set('kaye.plus.charging', true);
        $until = now()->addMonth()->startOfSecond();
        Sanctum::actingAs($this->person(30, $until));

        $this->getJson('/api/v1/me')->assertOk()
            ->assertJsonPath('plus', ['active' => true, 'until' => $until->toIso8601String()])
            ->assertJsonPath('charging', true);
    }

    public function test_an_expired_plus_is_not_a_plus(): void
    {
        Sanctum::actingAs($this->person(30, now()->subDay()));

        $this->getJson('/api/v1/me')->assertOk()->assertJsonPath('plus', ['active' => false, 'until' => null]);
    }

    public function test_an_account_without_plus_has_none(): void
    {
        Sanctum::actingAs($this->person(30, null));

        $this->getJson('/api/v1/me')->assertOk()
            ->assertJsonPath('plus', ['active' => false, 'until' => null])
            ->assertJsonPath('charging', false);
    }

    public function test_a_minor_never_has_plus_even_with_a_date_on_the_account(): void
    {
        Sanctum::actingAs($this->person(16, now()->addMonth()));

        $this->getJson('/api/v1/me')->assertOk()->assertJsonPath('plus', ['active' => false, 'until' => null]);
    }

    private function person(int $age, ?DateTimeInterface $plusUntil): User
    {
        $user = User::factory()->create(['birth_year' => now()->year - $age]);
        $user->forceFill(['plus_until' => $plusUntil])->save();

        return $user;
    }
}
