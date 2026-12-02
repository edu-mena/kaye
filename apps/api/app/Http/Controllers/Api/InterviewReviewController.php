<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Interview;
use App\Support\ReviewPayload;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;

/**
 * GET /interviews/{id}/review: what the person gets back for an interview practice they sent (ADR 0030). The
 * `id` is the 12 random characters POST /interviews returned: whoever has it sees the review, nobody else. Nothing
 * of the candidate comes out, only the score, the comment and who wrote it.
 */
class InterviewReviewController extends Controller
{
    public function show(string $id): JsonResponse
    {
        $interview = Interview::query()->where('public_id', $id)->with('review')->first();
        if (! $interview instanceof Interview) {
            return Submission::json(['error' => 'not_found'], 404);
        }

        return Submission::json(ReviewPayload::of($interview->review));
    }
}
