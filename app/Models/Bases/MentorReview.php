<?php

namespace App\Models\Bases;

use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * What a mentor wrote about a person's work (ADR 0030), an interview practice (`InterviewReview`) or a CV
 * (`CvReview`): a score from 1 to 5 and a comment. The mentor's name and role are copied, so the person sees who
 * reviewed even after the mentor leaves the list. Held until the team approves it when the work is a minor's, or
 * when the person reports it.
 *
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
 * @property ?Carbon $created_at
 */
#[Guarded(['id'])]
abstract class MentorReview extends Model
{
    public const MIN_SCORE = 1;

    public const MAX_SCORE = 5;

    public const MIN_COMMENT = 20;

    public const MAX_COMMENT = 2000;

    /** Held until the team approves it; the person only reads a visible one. */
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
