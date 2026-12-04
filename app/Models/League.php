<?php

namespace App\Models;

use Database\Factories\LeagueFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * A weekly league of about 30 people in one modality and level (ADR 0033). It holds no personal data itself:
 * who is in it is in `league_members`.
 *
 * @property string $modality
 * @property Carbon $week the Monday it starts on, in Angola
 * @property int $tier 1 is the lowest
 */
#[Guarded(['id'])]
class League extends Model
{
    /** @use HasFactory<LeagueFactory> */
    use HasFactory;

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['week' => 'date:Y-m-d', 'tier' => 'integer'];
    }

    /** @return HasMany<LeagueMember, $this> */
    public function members(): HasMany
    {
        return $this->hasMany(LeagueMember::class);
    }
}
