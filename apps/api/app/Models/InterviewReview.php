<?php

namespace App\Models;

use App\Models\Bases\MentorReview;
use Database\Factories\InterviewReviewFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * What a mentor wrote about an interview practice (ADR 0030). The limits and the moderation are `MentorReview`'s.
 *
 * @property int $interview_id
 */
class InterviewReview extends MentorReview
{
    /** @use HasFactory<InterviewReviewFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<Interview, $this>
     */
    public function interview(): BelongsTo
    {
        return $this->belongsTo(Interview::class);
    }
}
