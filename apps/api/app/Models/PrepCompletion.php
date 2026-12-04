<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * A topic of a Preparação subject (`t01`) a person finished, on the local day the app sent (ADR 0033).
 *
 * @property string $subject
 * @property string $topic
 * @property Carbon $completed_on Y-m-d
 * @property float|null $score
 */
#[Guarded(['id'])]
class PrepCompletion extends Model
{
    use BelongsToUser;

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['completed_on' => 'date:Y-m-d', 'score' => 'float'];
    }
}
