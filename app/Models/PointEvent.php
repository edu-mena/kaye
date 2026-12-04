<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use Database\Factories\PointEventFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * Points the server gave (ADR 0033). Only what the server graded: unique per person, source and reference.
 *
 * @property string $modality
 * @property int $points
 * @property string $source
 * @property string $ref
 * @property Carbon $day Y-m-d, in Angola
 */
#[Guarded(['id'])]
class PointEvent extends Model
{
    /** @use HasFactory<PointEventFactory> */
    use BelongsToUser, HasFactory;

    /** One daily challenge of a modality; `ref` is `{modality}:{day}`. */
    public const DAILY_CHALLENGE = 'daily_challenge';

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['day' => 'date:Y-m-d', 'points' => 'integer'];
    }
}
