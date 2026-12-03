<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use App\Models\Concerns\WaitsForTheTeam;
use Database\Factories\InstitutionClaimFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A person asks to speak for an institution (ADR 0031): their role and why. The team checks outside the app and
 * accepts it, which links the account, or refuses it with a note. It goes with the account.
 *
 * @property int $institution_id
 * @property int $user_id
 * @property string $role
 * @property string $message
 * @property string $status
 * @property ?string $note
 */
#[Guarded(['id'])]
class InstitutionClaim extends Model
{
    /** @use HasFactory<InstitutionClaimFactory> */
    use BelongsToUser, HasFactory, WaitsForTheTeam;

    public const ACCEPTED = 'accepted';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['reviewed_at' => 'datetime'];
    }

    /**
     * @return BelongsTo<Institution, $this>
     */
    public function institution(): BelongsTo
    {
        return $this->belongsTo(Institution::class);
    }
}
