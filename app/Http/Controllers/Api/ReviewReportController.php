<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CvReview;
use App\Models\CvSubmission;
use App\Models\Interview;
use App\Models\InterviewReview;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * POST /interviews/{id}/review/report and /cv-reviews/{id}/report (ADR 0030): the person who got a mentor's review
 * reports it, with the id they were given (no account needed, as to read it). Once: the review is held at once, so
 * it leaves the app until the team reads it and shows it again or takes it back.
 */
class ReviewReportController extends Controller
{
    /** Why: a contact or an offer of something paid, offensive words, wrong or useless, or something else. */
    public const REASONS = ['contact', 'offensive', 'wrong', 'other'];

    public function interview(Request $request, string $id): JsonResponse
    {
        $review = Interview::query()->where('public_id', $id)->first()?->review;

        return $this->report($request, $review);
    }

    public function cv(Request $request, string $id): JsonResponse
    {
        $review = CvSubmission::query()->where('public_id', $id)->first()?->review;

        return $this->report($request, $review);
    }

    private function report(Request $request, InterviewReview|CvReview|null $review): JsonResponse
    {
        if ($review === null) {
            return Submission::json(['error' => 'not_found'], 404);
        }
        $request->validate([
            'reason' => ['required', Rule::in(self::REASONS)],
            'text' => ['nullable', 'string', 'max:300'],
        ]);
        if ($review->reported_at === null) {
            $text = $request->string('text')->trim()->toString();
            $review->forceFill([
                'report_reason' => $request->string('reason')->toString(),
                'report_text' => $text === '' ? null : $text,
                'reported_at' => now(),
                'moderation' => InterviewReview::HELD,
            ])->save();
        }

        return Submission::json(['status' => 'reported'], 202);
    }
}
