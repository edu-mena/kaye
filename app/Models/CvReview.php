<?php

namespace App\Models;

use App\Models\Bases\MentorReview;
use Database\Factories\CvReviewFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * What a mentor wrote about a CV (ADR 0030). The limits and the moderation are `MentorReview`'s.
 *
 * @property int $cv_submission_id
 */
class CvReview extends MentorReview
{
    /** @use HasFactory<CvReviewFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<CvSubmission, $this>
     */
    public function cvSubmission(): BelongsTo
    {
        return $this->belongsTo(CvSubmission::class);
    }
}
