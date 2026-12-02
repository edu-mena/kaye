<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Http\Controllers\Api\MeController;
use App\Models\InterviewReview;
use App\Models\Mentor;
use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * What the mentor's routes share (ADR 0030): the mentor behind the request (the `mentor` middleware already refused
 * anyone else; this answers 403 too, so a controller never works without it), the score and comment of a review,
 * and the rule for a minor's work.
 */
trait ActsAsMentor
{
    protected static function mentor(Request $request): Mentor
    {
        $mentor = MeController::user($request)->mentorProfile();
        abort_unless($mentor instanceof Mentor, 403);

        return $mentor;
    }

    /**
     * The score and the comment of a review of an interview or a CV, or the answer that refuses them: 422 from the
     * rules, or `comment_refused` when the comment has a contact, a link or swearing.
     *
     * @return array{score: int, comment: string}|JsonResponse
     */
    protected static function reviewInput(Request $request): array|JsonResponse
    {
        $request->validate([
            'score' => ['required', 'integer', 'between:'.InterviewReview::MIN_SCORE.','.InterviewReview::MAX_SCORE],
            'comment' => ['required', 'string', 'min:'.InterviewReview::MIN_COMMENT, 'max:'.InterviewReview::MAX_COMMENT],
        ]);
        $comment = $request->string('comment')->trim()->toString();
        // No contacts, links or swearing: the person must not be taken out of the app, nor insulted.
        $reason = CommentFilter::refusal($comment, InterviewReview::MAX_COMMENT);
        if ($reason !== null) {
            return Submission::json(['error' => 'comment_refused', 'reason' => $reason], 422);
        }

        return ['score' => $request->integer('score'), 'comment' => $comment];
    }

    /**
     * A minor's work reaches a mentor only when the guardian knows.
     *
     * @param  array<string, mixed>  $candidate
     */
    protected static function guardianAllows(bool $minor, array $candidate): bool
    {
        return ! $minor || ($candidate['guardianInformed'] ?? false) === true;
    }
}
