<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use App\Models\Concerns\FlushesPublicContent;
use Database\Factories\GroupSessionRegistrationFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A person signed up for a group session (ADR 0030). It goes with the account, and the public list of sessions is
 * cleared on each one, so the places left are right.
 *
 * @property int $group_session_id
 * @property int $user_id
 */
#[Guarded(['id'])]
class GroupSessionRegistration extends Model
{
    /** @use HasFactory<GroupSessionRegistrationFactory> */
    use BelongsToUser, FlushesPublicContent, HasFactory;

    /**
     * @return BelongsTo<GroupSession, $this>
     */
    public function groupSession(): BelongsTo
    {
        return $this->belongsTo(GroupSession::class);
    }
}
