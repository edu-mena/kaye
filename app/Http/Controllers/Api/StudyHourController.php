<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Messaging\StudyReminders;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * PUT /me/study-hour: the hour (Angola) the person is free to study, for the daily reminder (ADR 0033); null
 * turns it off. Only the hours outside the quiet ones (22h to 7h) are accepted.
 */
class StudyHourController extends Controller
{
    public function update(Request $request): JsonResponse
    {
        $user = MeController::user($request);
        $request->validate([
            'hour' => ['present', 'nullable', 'integer', 'between:'.StudyReminders::FIRST_HOUR.','.StudyReminders::LAST_HOUR],
        ]);
        $hour = $request->input('hour');

        $user->forceFill(['study_hour' => is_numeric($hour) ? (int) $hour : null])->save();

        return response()->json(['studyHour' => $user->study_hour]);
    }
}
