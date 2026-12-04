<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use Database\Factories\ChallengeAnswerFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * One question of a daily challenge a person answered: whether it was right. The points of a repeated question
 * and the bonus for a mistake put right come from here (ADR 0033).
 *
 * @property string $question
 * @property bool $correct
 * @property Carbon $day
 */
#[Guarded(['id'])]
class ChallengeAnswer extends Model
{
    /** @use HasFactory<ChallengeAnswerFactory> */
    use BelongsToUser, HasFactory;

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['day' => 'date:Y-m-d', 'correct' => 'boolean'];
    }
}
