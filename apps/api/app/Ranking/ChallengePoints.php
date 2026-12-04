<?php

namespace App\Ranking;

use App\Enums\Modality;
use App\Models\ChallengeAnswer;
use App\Models\PointEvent;
use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * Grades a daily challenge on the server and gives its points once (ADR 0033, section 4). The values can change
 * without another ADR, as long as they keep its rules.
 */
class ChallengePoints
{
    /** A right answer the first time the person sees the question. */
    public const RIGHT = 20;

    /** Putting right a question the person had got wrong the last time. */
    public const REVIEW_BONUS = 5;

    /** The most a person earns in an Angolan day, in every modality together: the same with and without Plus. */
    public const DAILY_CAP = 250;

    /** Each earlier day in a row with a challenge adds this much, up to `MAX_STREAK`. */
    private const STREAK_STEP = 0.04;

    private const MAX_STREAK = 1.2;

    /**
     * Grades the answers (one option index per position, null for none) and records the attempt, its points and
     * each answer in one transaction. A second attempt of the same modality on the same day throws.
     *
     * @param  array<int, ChallengeQuestion|null>  $questions
     * @param  array<int, int|null>  $answers
     * @return array{points: int, capped: bool, results: list<array{index: int, correct: bool, answer: int, explanation?: string}>}
     *
     * @throws AlreadyAttempted
     */
    public function grade(User $user, Modality $modality, string $day, array $questions, array $answers): array
    {
        try {
            return DB::transaction(function () use ($user, $modality, $day, $questions, $answers): array {
                // One grading at a time per person, so two modalities at once cannot both pass the daily cap.
                User::query()->whereKey($user->getKey())->lockForUpdate()->first();
                if ($this->attempted($user, $modality, $day)) {
                    throw new AlreadyAttempted;
                }

                $earned = 0;
                $results = [];
                foreach ($questions as $index => $question) {
                    if (! $question instanceof ChallengeQuestion) {
                        continue;
                    }
                    $correct = ($answers[$index] ?? null) === $question->answer;
                    if ($correct) {
                        $earned += $this->pointsFor($user, $question->ref);
                    }
                    ChallengeAnswer::query()->create(['user_id' => $user->getKey(), 'question' => $question->ref, 'correct' => $correct, 'day' => $day]);
                    $results[] = ['index' => $index, 'correct' => $correct, 'answer' => $question->answer]
                        + ($question->explanation === null ? [] : ['explanation' => $question->explanation]);
                }

                $total = (int) round($earned * $this->streakMultiplier($user, $day));
                $left = max(0, self::DAILY_CAP - (int) PointEvent::query()->where('user_id', $user->getKey())->where('day', $day)->sum('points'));
                $points = min($total, $left);
                PointEvent::query()->create([
                    'user_id' => $user->getKey(),
                    'modality' => $modality->value,
                    'points' => $points,
                    'source' => PointEvent::DAILY_CHALLENGE,
                    'ref' => self::ref($modality, $day),
                    'day' => $day,
                ]);

                return ['points' => $points, 'capped' => $points < $total, 'results' => $results];
            });
        } catch (UniqueConstraintViolationException) {
            throw new AlreadyAttempted;
        }
    }

    public function attempted(User $user, Modality $modality, string $day): bool
    {
        return PointEvent::query()->where(['user_id' => $user->getKey(), 'source' => PointEvent::DAILY_CHALLENGE, 'ref' => self::ref($modality, $day)])->exists();
    }

    public static function ref(Modality $modality, string $day): string
    {
        return "{$modality->value}:{$day}";
    }

    /**
     * Right the first time is worth the most; each earlier sighting of the question halves, thirds… it; a mistake
     * put right earns a bonus on top.
     */
    private function pointsFor(User $user, string $question): int
    {
        $earlier = ChallengeAnswer::query()->where('user_id', $user->getKey())->where('question', $question)->latest('id')->get(['correct']);
        $points = max(1, intdiv(self::RIGHT, $earlier->count() + 1));

        return $earlier->first()?->correct === false ? $points + self::REVIEW_BONUS : $points;
    }

    /** The days in a row, before this one, with a challenge: a small multiplier, at most `MAX_STREAK`. */
    private function streakMultiplier(User $user, string $day): float
    {
        $needed = (int) ceil((self::MAX_STREAK - 1) / self::STREAK_STEP);
        $days = PointEvent::query()->where('user_id', $user->getKey())->where('source', PointEvent::DAILY_CHALLENGE)
            ->where('day', '<', $day)->where('day', '>=', Carbon::parse($day)->subDays($needed)->toDateString())
            ->distinct()->toBase()->pluck('day')->map(fn (mixed $value): string => substr(is_string($value) ? $value : '', 0, 10))->all();

        $streak = 0;
        $expected = Carbon::parse($day)->subDay();
        while (in_array($expected->toDateString(), $days, true)) {
            $streak++;
            $expected->subDay();
        }

        return min(self::MAX_STREAK, 1 + $streak * self::STREAK_STEP);
    }
}
