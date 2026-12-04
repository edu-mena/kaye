<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use Database\Factories\LeagueMemberFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A person in a weekly league (ADR 0033). `points` is the week's total, written when it closes.
 *
 * @property int $league_id
 * @property int $user_id
 * @property int $points
 */
#[Guarded(['id'])]
class LeagueMember extends Model
{
    /** @use HasFactory<LeagueMemberFactory> */
    use BelongsToUser, HasFactory;

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['points' => 'integer'];
    }

    /** @return BelongsTo<League, $this> */
    public function league(): BelongsTo
    {
        return $this->belongsTo(League::class);
    }
}
