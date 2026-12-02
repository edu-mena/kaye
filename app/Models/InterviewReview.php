<?php

namespace App\Models;

use Database\Factories\InterviewReviewFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * What a mentor wrote about an interview practice: a score from 1 to 5 and a comment (ADR 0030). The mentor's name
 * and role are copied, so the person sees who reviewed even after the mentor leaves the list.
 *
 * @property int $interview_id
 * @property ?int $mentor_id
 * @property string $mentor_name
 * @property string $mentor_role
 * @property int $score
 * @property string $comment
 * @property string $moderation
 * @property ?int $moderated_by
 * @property ?string $report_reason
 * @property ?string $report_text
 * @property ?Carbon $reported_at
 */
#[Guarded(['id'])]
class InterviewReview extends Model
{
    /** @use HasFactory<InterviewReviewFactory> */
    use HasFactory;

    public const MIN_SCORE = 1;

    public const MAX_SCORE = 5;

    public const MIN_COMMENT = 20;

    public const MAX_COMMENT = 2000;

    /**
     * @return BelongsTo<Interview, $this>
     */
    public function interview(): BelongsTo
    {
        return $this->belongsTo(Interview::class);
    }

    /** Held until the team approves it (a review of a minor's work); the person only reads a visible one. */
    public const HELD = 'held';

    public const VISIBLE = 'visible';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['score' => 'integer', 'moderated_at' => 'datetime', 'reported_at' => 'datetime'];
    }
}
