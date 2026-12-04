<?php

namespace App\Ranking;

use App\Enums\Modality;
use App\Models\League;
use App\Models\LeagueMember;
use App\Models\PointEvent;
use App\Models\User;
use Illuminate\Contracts\Cache\Repository;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;

/**
 * The weekly leagues of the ranking (ADR 0033, section 2). A week starts on Monday at 00:00 in Angola; when it
 * closes, the first 5 of each league go up a level and the last 5 go down. Only adults with a pseudonym are ever
 * placed or shown: whoever is a minor, or not known to be an adult, never appears.
 */
class Leagues
{
    /** About this many people per league. */
    public const SIZE = 30;

    /** How many go up and down at the end of the week. */
    public const MOVE = 5;

    public const LOWEST_TIER = 1;

    public const TOP_TIER = 10;

    /** Below this many players a modality shows no ranking: the community is still growing. */
    public const MIN_PLAYERS = 50;

    /** How long the week's points and the player count are kept (the file cache of ADR 0029). */
    private const CACHE_SECONDS = 300;

    /** The Monday the week of an Angolan day starts on (Y-m-d). */
    public static function weekOf(string $day): string
    {
        return Carbon::parse($day)->startOfWeek(Carbon::MONDAY)->toDateString();
    }

    public static function currentWeek(): string
    {
        return self::weekOf(DailyChallenge::today());
    }

    /** May appear in the ranking: an adult (by the birth year) with a pseudonym. */
    public static function eligible(User $user): bool
    {
        return $user->isAdult() && $user->pseudonym !== null;
    }

    /**
     * The players of a modality: the eligible people who earned points in it this week or the one before.
     */
    public function players(Modality $modality): int
    {
        $since = Carbon::parse(self::currentWeek())->subWeek()->toDateString();

        return (int) $this->cache()->remember("ranking-players:{$modality->value}", self::CACHE_SECONDS, fn (): int => PointEvent::query()
            ->where('modality', $modality->value)->where('day', '>=', $since)
            ->whereIn('user_id', User::query()->whereNotNull('pseudonym')->whereNotNull('birth_year')
                ->where('birth_year', '<=', (int) now()->year - User::ADULT_AGE)->select('id'))
            ->distinct()->count('user_id'));
    }

    /**
     * The league of the person this week, joining one when they have none: the level of their last league (the
     * lowest for someone new), in the first league of that level with room, or a new one.
     */
    public function join(User $user, Modality $modality, ?string $week = null): League
    {
        $week ??= self::currentWeek();

        return DB::transaction(function () use ($user, $modality, $week): League {
            // One join at a time per person, so two requests at once do not place them in two leagues.
            User::query()->whereKey($user->getKey())->lockForUpdate()->first();
            $current = $this->leagueOf($user->id, $modality, $week);
            if ($current instanceof League) {
                return $current;
            }

            $tier = $this->lastTiers([$user->id], $modality)[$user->id] ?? self::LOWEST_TIER;
            $league = League::query()->where(['modality' => $modality->value, 'week' => $week, 'tier' => $tier])
                ->withCount('members')->oldest('id')->get()
                ->first(fn (League $league): bool => $league->getAttribute('members_count') < self::SIZE)
                ?? League::query()->create(['modality' => $modality->value, 'week' => $week, 'tier' => $tier]);
            $league->members()->create(['user_id' => $user->getKey()]);

            return $league;
        });
    }

    public function leagueOf(int $userId, Modality $modality, string $week): ?League
    {
        return League::query()->where(['modality' => $modality->value, 'week' => $week])
            ->whereHas('members', fn ($members) => $members->where('user_id', $userId))->first();
    }

    /**
     * The league's table, best first (ties by who joined the Kayé first). Only eligible people: a member who
     * became a minor or lost the pseudonym is left out.
     *
     * @return list<array{user_id: int, pseudonym: string, points: int}>
     */
    public function standings(League $league, bool $fresh = false): array
    {
        $members = $league->members()->with('user:id,pseudonym,birth_year')->get()
            ->filter(fn (LeagueMember $member): bool => $member->user instanceof User && self::eligible($member->user));
        $ids = $members->pluck('user_id')->all();
        $sum = fn (): array => PointEvent::query()->where('modality', $league->modality)
            ->whereBetween('day', [$league->week->toDateString(), $league->week->copy()->addDays(6)->toDateString()])
            ->whereIn('user_id', $ids)->groupBy('user_id')->toBase()->selectRaw('user_id, SUM(points) AS total')
            ->pluck('total', 'user_id')->map(fn (mixed $total): int => is_numeric($total) ? (int) $total : 0)->all();
        /** @var array<int, int> $points */
        $points = $fresh ? $sum() : $this->cache()->remember("league-points:{$league->id}", self::CACHE_SECONDS, $sum);

        return array_values($members
            ->map(fn (LeagueMember $member): array => [
                'user_id' => $member->user_id,
                'pseudonym' => (string) $member->user?->pseudonym,
                'points' => $points[$member->user_id] ?? 0,
            ])
            ->sort(fn (array $a, array $b): int => [$b['points'], $a['user_id']] <=> [$a['points'], $b['user_id']])
            ->all());
    }

    /** How many go up (or down) in a league of this size: 5, or fewer when the league is small. */
    public static function moves(int $size): int
    {
        return min(self::MOVE, intdiv($size, 2));
    }

    /**
     * Closes a week: writes each member's points and says the level each one plays at next. The first `MOVE`
     * with points go up, the last `MOVE` of the others go down.
     *
     * @return array<int, int> the next level by user id
     */
    public function close(Modality $modality, string $week): array
    {
        $next = [];
        foreach (League::query()->where(['modality' => $modality->value, 'week' => $week])->get() as $league) {
            $table = $this->standings($league, fresh: true);
            $moves = self::moves(count($table));
            $up = array_slice(array_filter($table, fn (array $row): bool => $row['points'] > 0), 0, $moves);
            $upIds = array_column($up, 'user_id');
            $others = array_values(array_diff(array_column($table, 'user_id'), $upIds));
            $downIds = $moves > 0 ? array_slice($others, -$moves) : [];
            foreach ($table as $row) {
                LeagueMember::query()->where(['league_id' => $league->getKey(), 'user_id' => $row['user_id']])->update(['points' => $row['points']]);
                $step = in_array($row['user_id'], $upIds, true) ? 1 : (in_array($row['user_id'], $downIds, true) ? -1 : 0);
                $next[$row['user_id']] = max(self::LOWEST_TIER, min(self::TOP_TIER, $league->tier + $step));
            }
        }

        return $next;
    }

    /**
     * Places the eligible people who played the week before in this week's leagues, by level, in leagues of about
     * `SIZE`. Someone new starts at the lowest level. Does nothing when the week already has leagues (a second run).
     *
     * @param  array<int, int>  $next  the level by user id that the closed week gave
     * @return int how many were placed
     */
    public function distribute(Modality $modality, string $week, array $next): int
    {
        if (League::query()->where(['modality' => $modality->value, 'week' => $week])->exists()) {
            return 0;
        }
        $previous = Carbon::parse($week)->subWeek();
        $active = PointEvent::query()->where('modality', $modality->value)
            ->whereBetween('day', [$previous->toDateString(), $previous->copy()->addDays(6)->toDateString()])
            ->distinct()->pluck('user_id')->all();
        $ids = User::query()->whereKey($active)->get(['id', 'pseudonym', 'birth_year'])
            ->filter(fn (User $user): bool => self::eligible($user))->modelKeys();
        sort($ids);
        $last = $this->lastTiers(array_values(array_diff($ids, array_keys($next))), $modality);

        $byTier = [];
        foreach ($ids as $id) {
            $byTier[$next[$id] ?? $last[$id] ?? self::LOWEST_TIER][] = $id;
        }
        foreach ($byTier as $tier => $members) {
            $count = max(1, (int) round(count($members) / self::SIZE));
            $leagues = [];
            foreach (range(1, $count) as $ignored) {
                $leagues[] = League::query()->create(['modality' => $modality->value, 'week' => $week, 'tier' => $tier]);
            }
            foreach ($members as $index => $id) {
                $leagues[$index % $count]->members()->create(['user_id' => $id]);
            }
        }

        return count($ids);
    }

    /**
     * The level of each person's most recent league in the modality, for those who had one.
     *
     * @param  list<int>  $ids
     * @return array<int, int>
     */
    private function lastTiers(array $ids, Modality $modality): array
    {
        if ($ids === []) {
            return [];
        }

        $tiers = [];
        foreach (LeagueMember::query()->join('leagues', 'leagues.id', '=', 'league_members.league_id')
            ->where('leagues.modality', $modality->value)->whereIn('league_members.user_id', $ids)
            ->orderByDesc('leagues.week')->toBase()->get(['league_members.user_id', 'leagues.tier']) as $row) {
            $userId = is_numeric($row->user_id ?? null) ? (int) $row->user_id : 0;
            $tiers[$userId] ??= is_numeric($row->tier ?? null) ? (int) $row->tier : self::LOWEST_TIER;
        }

        return $tiers;
    }

    private function cache(): Repository
    {
        return Cache::store(Config::string('cache.limiter'));
    }
}
