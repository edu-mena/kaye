<?php

namespace App\Http\Controllers\Api\Concerns;

use App\Http\Controllers\Api\MeController;
use App\Models\InterviewReview;
use App\Models\Mentor;
use App\Support\CommentFilter;
use App\Support\Submission;
use Illuminate\Database\Eloquent\Model;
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

    /**
     * The 422 when one of the texts has a contact, a link or swearing; null when they are all fine.
     *
     * @param  list<string>  $texts
     */
    protected static function refusedText(string $error, array $texts, int $max): ?JsonResponse
    {
        foreach ($texts as $text) {
            $reason = CommentFilter::refusal($text, $max);
            if ($reason !== null) {
                return Submission::json(['error' => $error, 'reason' => $reason], 422);
            }
        }

        return null;
    }

    /**
     * The 409 when the mentor already has `$max` of this kind waiting for the team; null otherwise.
     *
     * @param  class-string<Model>  $model
     */
    protected static function tooManyWaiting(string $model, Mentor $mentor, int $max): ?JsonResponse
    {
        $waiting = $model::query()->where('mentor_id', $mentor->getKey())->where('status', 'received')->count();

        return $waiting >= $max ? Submission::json(['error' => 'too_many_waiting'], 409) : null;
    }
}
