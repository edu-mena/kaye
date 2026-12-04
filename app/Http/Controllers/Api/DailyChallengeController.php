<?php

namespace App\Http\Controllers\Api;

use App\Enums\Modality;
use App\Http\Controllers\Controller;
use App\Models\PointEvent;
use App\Ranking\AlreadyAttempted;
use App\Ranking\ChallengePoints;
use App\Ranking\ChallengeQuestion;
use App\Ranking\DailyChallenge;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * The daily challenge of a modality (ADR 0033): GET gives the day's questions without their answers, POST grades
 * them on the server and gives the points once. Only these points count for the ranking.
 */
class DailyChallengeController extends Controller
{
    public function __construct(private DailyChallenge $challenge, private ChallengePoints $points) {}

    public function show(Request $request, string $modality): JsonResponse
    {
        $user = MeController::user($request);
        $kind = $this->modality($modality);
        $day = DailyChallenge::today();
        $questions = $this->questions($kind, $day);
        $attempt = PointEvent::query()->where(['user_id' => $user->getKey(), 'source' => PointEvent::DAILY_CHALLENGE, 'ref' => ChallengePoints::ref($kind, $day)])->first();

        return response()->json([
            'modality' => $kind->value,
            'day' => $day,
            'attempted' => $attempt instanceof PointEvent,
            'points' => $attempt?->points,
            'questions' => collect($questions)->filter()
                ->map(fn (ChallengeQuestion $question, int $index): array => ['index' => $index, ...$question->shown])->values()->all(),
        ])->header('Cache-Control', 'no-store');
    }

    /** `{day, answers}`: the day it was read (a challenge read yesterday is over) and an option index per position. */
    public function answer(Request $request, string $modality): JsonResponse
    {
        $user = MeController::user($request);
        $kind = $this->modality($modality);
        $request->validate([
            'day' => ['required', 'date_format:Y-m-d'],
            'answers' => ['required', 'array', 'size:'.DailyChallenge::QUESTIONS],
            'answers.*' => ['nullable', 'integer', 'min:0', 'max:9'],
        ]);
        $day = DailyChallenge::today();
        if ($request->string('day')->value() !== $day) {
            return response()->json(['code' => 'day_over', 'day' => $day], 409);
        }
        $questions = $this->questions($kind, $day);
        /** @var array<int, int|null> $answers */
        $answers = array_map(fn (mixed $value): ?int => is_numeric($value) ? (int) $value : null, array_values((array) $request->input('answers')));

        try {
            return response()->json($this->points->grade($user, $kind, $day, $questions, $answers));
        } catch (AlreadyAttempted) {
            return response()->json(['code' => 'already_attempted'], 409);
        }
    }

    private function modality(string $value): Modality
    {
        $modality = Modality::tryFrom($value);
        abort_unless($modality instanceof Modality, 404);

        return $modality;
    }

    /**
     * @return array<int, ChallengeQuestion|null>
     */
    private function questions(Modality $modality, string $day): array
    {
        $questions = $this->challenge->questions($modality, $day);
        abort_if($questions === [], 404, 'This modality has no question bank yet.');

        return $questions;
    }
}
