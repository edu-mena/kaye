<?php

namespace App\Models;

use Database\Factories\CvReviewFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * What a mentor wrote about a CV: a score from 1 to 5 and a comment, with the same limits as the interviews'
 * (`InterviewReview`). The mentor's name and role are copied, as there.
 *
 * @property int $cv_submission_id
 * @property ?int $mentor_id
 * @property string $mentor_name
 * @property string $mentor_role
 * @property int $score
 * @property string $comment
 * @property string $moderation
 * @property ?int $moderated_by
 */
#[Guarded(['id'])]
class CvReview extends Model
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

    /** Held until the team approves it (a review of a minor's work); the person only reads a visible one. */
    public const HELD = 'held';

    public const VISIBLE = 'visible';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['score' => 'integer', 'moderated_at' => 'datetime'];
    }
}
