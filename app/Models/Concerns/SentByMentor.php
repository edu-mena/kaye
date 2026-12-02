<?php

namespace App\Models\Concerns;

use App\Models\Mentor;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Work a mentor sends to the team (ADR 0030): a post, a proposal of a simulation, a group session.
 */
trait SentByMentor
{
    /**
     * @return BelongsTo<Mentor, $this>
     */
    public function mentor(): BelongsTo
    {
        return $this->belongsTo(Mentor::class);
    }
}
