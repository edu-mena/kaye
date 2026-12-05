<?php

namespace Tests\Feature;

use App\Enums\StaffRole;
use App\Filament\Widgets\OverviewStats;
use App\Models\User;
use Filament\Facades\Filament;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Laravel\Sanctum\Sanctum;
use Livewire\Livewire;
use Tests\TestCase;

/**
 * Who uses the app (`users.last_seen_at`): noted at most once a day on a signed-in request, without touching
 * `updated_at`, and counted on the dashboard for the last 7 and 30 days, without the team's accounts.
 */
class ActiveUsersTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_signed_in_request_notes_the_day_once(): void
    {
        Carbon::setTestNow('2026-12-05 09:00:00');
        $user = User::factory()->create(['last_seen_at' => null, 'updated_at' => '2026-11-01 10:00:00']);
        Sanctum::actingAs($user);

        $this->getJson('/api/v1/me')->assertOk();
        $user->refresh();
        $this->assertSame('2026-12-05 09:00:00', $user->last_seen_at?->toDateTimeString());
        $this->assertSame('2026-11-01 10:00:00', $user->updated_at?->toDateTimeString(), 'Using the app is not an edit.');

        // Later the same day: no new write.
        Carbon::setTestNow('2026-12-05 18:00:00');
        $this->getJson('/api/v1/me')->assertOk();
        $this->assertSame('2026-12-05 09:00:00', $user->refresh()->last_seen_at?->toDateTimeString());

        // The next day: noted again.
        Carbon::setTestNow('2026-12-06 08:00:00');
        $this->getJson('/api/v1/me')->assertOk();
        $this->assertSame('2026-12-06 08:00:00', $user->refresh()->last_seen_at?->toDateTimeString());
    }

    public function test_a_request_without_an_account_notes_nothing(): void
    {
        $user = User::factory()->create(['last_seen_at' => null]);

        $this->getJson('/api/v1/me')->assertUnauthorized();
        $this->getJson('/api/v1/areas')->assertOk();

        $this->assertNull($user->refresh()->last_seen_at);
    }

    public function test_the_dashboard_counts_the_active_people_without_the_team(): void
    {
        Carbon::setTestNow('2026-12-05 12:00:00');
        config(['kaye.admin_emails' => ['admin@kaye.test']]);
        User::factory()->create(['last_seen_at' => now()->subDays(2)]);
        User::factory()->create(['last_seen_at' => now()->subDays(20)]);
        User::factory()->create(['last_seen_at' => now()->subDays(40)]);
        User::factory()->create(['last_seen_at' => null]);
        $admin = User::factory()->staff(StaffRole::Admin)->create(['email' => 'admin@kaye.test', 'last_seen_at' => now()]);

        $this->actingAs($admin);
        Filament::setCurrentPanel(Filament::getPanel('admin'));

        Livewire::test(OverviewStats::class)
            ->assertSee('Ativos (7 dias)')
            ->assertSee('2 em 30 dias · 4 contas');
    }

    public function test_a_reviewer_does_not_see_the_active_people(): void
    {
        config(['kaye.admin_emails' => ['reviewer@kaye.test']]);
        $this->actingAs(User::factory()->staff(StaffRole::Reviewer)->create(['email' => 'reviewer@kaye.test']));
        Filament::setCurrentPanel(Filament::getPanel('admin'));

        Livewire::test(OverviewStats::class)->assertDontSee('Ativos (7 dias)');
    }
}
