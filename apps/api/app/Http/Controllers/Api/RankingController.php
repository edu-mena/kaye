<?php

namespace App\Http\Controllers\Api;

use App\Enums\Modality;
use App\Http\Controllers\Controller;
use App\Ranking\Leagues;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Config;

/**
 * GET /ranking/{modality}: the person's league this week (ADR 0033). Minors, and whoever is not known to be an
 * adult, get only their own XP; an adult without a pseudonym is asked for one; below 50 players the community is
 * still growing and nothing is shown.
 */
class RankingController extends Controller
{
    public function __construct(private Leagues $leagues) {}

    public function show(Request $request, string $modality): JsonResponse
    {
        $user = MeController::user($request);
        $kind = Modality::tryFrom($modality);
        abort_unless($kind instanceof Modality, 404);

        $status = match (true) {
            ! $user->isAdult() => 'adults_only',
            $user->pseudonym === null => 'pseudonym_needed',
            $this->leagues->players($kind) < Leagues::MIN_PLAYERS => 'growing',
            default => 'ok',
        };
        if ($status !== 'ok') {
            return response()->json(['status' => $status, 'xp' => $user->xp])->header('Cache-Control', 'no-store');
        }

        $league = $this->leagues->join($user, $kind);
        $table = $this->leagues->standings($league);
        $position = (int) array_search($user->getKey(), array_column($table, 'user_id'), true);
        $moves = Leagues::moves(count($table));
        $mine = $table[$position]['points'] ?? 0;

        return response()->json([
            'status' => 'ok',
            'xp' => $user->xp,
            'modality' => $kind->value,
            'week' => $league->week->toDateString(),
            'endsAt' => Carbon::parse($league->week->toDateString(), Config::string('app.schedule_timezone', 'Africa/Luanda'))->addWeek()->toIso8601String(),
            'tier' => $league->tier,
            'moves' => $moves,
            'position' => $position + 1,
            'points' => $mine,
            'toPromote' => $this->toPromote($table, $position, $moves, $league->tier),
            'league' => array_map(fn (array $row, int $index): array => [
                'position' => $index + 1,
                'pseudonym' => $row['pseudonym'],
                'points' => $row['points'],
                'me' => $index === $position,
            ], $table, array_keys($table)),
        ])->header('Cache-Control', 'no-store');
    }

    /**
     * Points still needed to be among those who go up: 0 when already there, null at the top level or in a league
     * too small to move.
     *
     * @param  list<array{user_id: int, pseudonym: string, points: int}>  $table
     */
    private function toPromote(array $table, int $position, int $moves, int $tier): ?int
    {
        if ($moves === 0 || $tier >= Leagues::TOP_TIER) {
            return null;
        }
        $mine = $table[$position]['points'];
        if ($position < $moves && $mine > 0) {
            return 0;
        }
        $others = array_values(array_filter($table, fn (array $row, int $index): bool => $index !== $position, ARRAY_FILTER_USE_BOTH));

        return max(1, ($others[$moves - 1]['points'] ?? 0) - $mine + 1);
    }
}
