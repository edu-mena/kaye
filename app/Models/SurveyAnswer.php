<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * One person's answers to an in-app questionnaire, once per questionnaire: what they want to be, what stands in
 * their way and what Kayé should do next. Read by the team in the panel to decide what to build.
 *
 * @property string $survey
 * @property string $goal
 * @property list<string> $blockers
 * @property string|null $next
 * @property Carbon $created_at
 */
#[Guarded(['id'])]
class SurveyAnswer extends Model
{
    use BelongsToUser;

    /** The questionnaires the app may answer; an unknown one is a 404. */
    public const SURVEYS = ['founders-2026-12'];

    /** What stands between the person and their goal; up to three. */
    public const BLOCKERS = ['path', 'money', 'exams', 'experience', 'contacts', 'jobs', 'other'];

    public const MAX_BLOCKERS = 3;

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['blockers' => 'array'];
    }
}
