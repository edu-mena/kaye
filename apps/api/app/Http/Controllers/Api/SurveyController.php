<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SurveyAnswer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * The in-app questionnaires: GET /me/surveys/{survey} says whether the person answered it; POST answers it, once.
 */
class SurveyController extends Controller
{
    public function show(Request $request, string $survey): JsonResponse
    {
        $user = MeController::user($request);
        abort_unless(in_array($survey, SurveyAnswer::SURVEYS, true), 404);

        $answered = SurveyAnswer::query()->where('user_id', $user->getKey())->where('survey', $survey)->exists();

        return response()->json(['survey' => $survey, 'answered' => $answered]);
    }

    public function store(Request $request, string $survey): JsonResponse
    {
        $user = MeController::user($request);
        abort_unless(in_array($survey, SurveyAnswer::SURVEYS, true), 404);
        $request->validate([
            'goal' => ['required', 'string', 'min:2', 'max:200'],
            'blockers' => ['required', 'array', 'min:1', 'max:'.SurveyAnswer::MAX_BLOCKERS],
            'blockers.*' => ['required', 'string', 'distinct', Rule::in(SurveyAnswer::BLOCKERS)],
            'next' => ['nullable', 'string', 'max:500'],
        ]);

        $exists = SurveyAnswer::query()->where('user_id', $user->getKey())->where('survey', $survey)->exists();
        abort_if($exists, 409);

        $next = $request->string('next')->trim()->value();
        SurveyAnswer::query()->create([
            'user_id' => $user->getKey(),
            'survey' => $survey,
            'goal' => $request->string('goal')->trim()->value(),
            'blockers' => array_values(array_filter((array) $request->input('blockers'), is_string(...))),
            'next' => $next === '' ? null : $next,
        ]);

        return response()->json(['survey' => $survey, 'answered' => true], 201);
    }
}
