<?php

namespace App\Support;

use App\Models\CvReview;
use App\Models\InterviewReview;

/**
 * What the person gets back for a practice or a CV they sent (ADR 0030): waiting, or the score, the comment and who
 * wrote it. Nothing of the person comes out. Shared by `GET /interviews/{id}/review` and `GET /cv-reviews/{id}`.
 */
final class ReviewPayload
{
    /**
     * @return array{status: string, review: array<string, mixed>|null}
     */
    public static function of(InterviewReview|CvReview|null $review): array
    {
        if ($review === null) {
            return ['status' => 'pending', 'review' => null];
        }

        return [
            'status' => 'reviewed',
            'review' => [
                'score' => $review->score,
                'comment' => $review->comment,
                'mentor' => ['name' => $review->mentor_name, 'role' => $review->mentor_role],
                'at' => $review->created_at?->toIso8601String(),
            ],
        ];
    }
}
