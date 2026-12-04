<?php

namespace Tests\Feature;

use App\Models\League;
use App\Models\LeagueMember;
use App\Models\PointEvent;
use App\Models\User;
use App\Ranking\Leagues;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

/**
 * ADR 0033: the weekly leagues. When a week closes, the first 5 go up and the last 5 go down; a minor, or someone
 * not known to be an adult, is never placed in a league nor shown in one.
 */
class LeaguesTest extends TestCase
{
    use RefreshDatabase;

    private function previousWeek(): string
    {
        return Carbon::parse(Leagues::currentWeek())->subWeek()->toDateString();
    }

    private function player(string $pseudonym, int $points, string $week, ?User $user = null): User
    {
        $user ??= User::factory()->create(['pseudonym' => $pseudonym]);
        $day = Carbon::parse($week)->addDays(2)->toDateString();
        PointEvent::factory()->create(['user_id' => $user->getKey(), 'points' => $points, 'ref' => "math:{$day}", 'day' => $day]);

        return $user;
    }

    private function tierThisWeek(User $user): ?int
    {
        $league = League::query()->where(['modality' => 'math', 'week' => Leagues::currentWeek()])
            ->whereHas('members', fn ($members) => $members->where('user_id', $user->getKey()))->first();

        return $league?->tier;
    }

    public function test_the_first_five_go_up_and_the_last_five_go_down_when_the_week_closes(): void
    {
        $league = League::query()->create(['modality' => 'math', 'week' => $this->previousWeek(), 'tier' => 2]);
        $players = [];
        foreach (range(1, 12) as $i) {
            // 120, 110, … 10 points: player 1 is first, player 12 last.
            $players[$i] = $this->player("player_{$i}", 130 - $i * 10, $this->previousWeek());
            $league->members()->create(['user_id' => $players[$i]->getKey()]);
        }
        $newcomer = $this->player('newcomer', 500, $this->previousWeek());

        $this->assertSame(0, Artisan::call('kaye:leagues'));

        foreach ($players as $i => $player) {
            $this->assertSame($i <= 5 ? 3 : ($i >= 8 ? 1 : 2), $this->tierThisWeek($player), "player_{$i}");
        }
        // Someone new starts at the lowest level, however many points they made.
        $this->assertSame(Leagues::LOWEST_TIER, $this->tierThisWeek($newcomer));
        // The closed week keeps each one's points.
        $this->assertSame(120, LeagueMember::query()->where(['league_id' => $league->getKey(), 'user_id' => $players[1]->getKey()])->value('points'));

        // A second run in the same week changes nothing.
        $leagues = League::query()->count();
        $this->assertSame(0, Artisan::call('kaye:leagues'));
        $this->assertSame($leagues, League::query()->count());
    }

    public function test_nobody_goes_up_without_points_and_the_lowest_level_is_the_floor(): void
    {
        $league = League::query()->create(['modality' => 'math', 'week' => $this->previousWeek(), 'tier' => Leagues::LOWEST_TIER]);
        $idle = User::factory()->create(['pseudonym' => 'idle']);
        $league->members()->create(['user_id' => $idle->getKey()]);
        $active = $this->player('active', 0, $this->previousWeek(), $idle);
        $scorer = $this->player('scorer', 40, $this->previousWeek());
        $league->members()->create(['user_id' => $scorer->getKey()]);

        Artisan::call('kaye:leagues');

        $this->assertSame(Leagues::LOWEST_TIER + 1, $this->tierThisWeek($scorer));
        $this->assertSame(Leagues::LOWEST_TIER, $this->tierThisWeek($active));
    }

    public function test_minors_and_people_without_a_birth_year_are_never_placed_in_a_league(): void
    {
        $league = League::query()->create(['modality' => 'math', 'week' => $this->previousWeek(), 'tier' => 2]);
        $adult = $this->player('adult', 50, $this->previousWeek());
        // Bad data on purpose: a pseudonym on rows that must never have one.
        $minor = $this->player('minor', 90, $this->previousWeek(), User::factory()->minor()->create(['pseudonym' => 'minor']));
        $unknown = $this->player('unknown', 80, $this->previousWeek(), User::factory()->create(['pseudonym' => 'unknown', 'birth_year' => null]));
        foreach ([$adult, $minor, $unknown] as $user) {
            $league->members()->create(['user_id' => $user->getKey()]);
        }

        Artisan::call('kaye:leagues');

        $this->assertNotNull($this->tierThisWeek($adult));
        $this->assertNull($this->tierThisWeek($minor));
        $this->assertNull($this->tierThisWeek($unknown));
    }

    public function test_the_ranking_never_shows_a_minor_and_gives_a_minor_only_their_xp(): void
    {
        $week = Leagues::currentWeek();
        foreach (range(1, Leagues::MIN_PLAYERS - 1) as $i) {
            $this->player("player_{$i}", $i, $week);
        }
        $me = $this->player('me', 30, $week);
        $minor = $this->player('minor', 999, $week, User::factory()->minor()->create(['pseudonym' => 'minor', 'xp' => 70]));

        // The minor is in my league by bad data; the ranking still leaves them out.
        Sanctum::actingAs($me);
        $league = $this->getJson('/api/v1/ranking/math')->assertOk()->assertJsonPath('status', 'ok');
        League::query()->firstOrFail()->members()->create(['user_id' => $minor->getKey()]);
        $response = $this->getJson('/api/v1/ranking/math')->assertOk();
        $this->assertNotContains('minor', $response->collect('league')->pluck('pseudonym'));
        $this->assertCount(1, $response->collect('league')->where('me', true));
        $this->assertSame($league->json('position'), $response->json('position'));

        Sanctum::actingAs($minor);
        // The XP is the server's points, not the old `users.xp` column.
        $this->getJson('/api/v1/ranking/math')->assertOk()->assertExactJson(['status' => 'adults_only', 'xp' => 999]);
        $this->assertSame(1, LeagueMember::query()->where('user_id', $minor->getKey())->count());
    }

    public function test_a_modality_with_fewer_than_fifty_players_is_still_growing(): void
    {
        $me = $this->player('me', 30, Leagues::currentWeek());
        // Another modality and an older week count for the XP too.
        PointEvent::factory()->create(['user_id' => $me->getKey(), 'modality' => 'psychotech', 'points' => 15, 'ref' => 'psychotech:2026-01-05', 'day' => '2026-01-05']);
        Sanctum::actingAs($me);

        $this->getJson('/api/v1/ranking/math')->assertOk()->assertExactJson(['status' => 'growing', 'xp' => 45]);
        $this->assertFalse(LeagueMember::query()->exists());
    }
}
