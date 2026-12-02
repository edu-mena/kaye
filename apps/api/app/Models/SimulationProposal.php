<?php

namespace App\Models;

use Database\Factories\SimulationProposalFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A working day a mentor wrote for one of their professions (ADR 0030). The team reads it, and accepting it makes a
 * draft `Simulation` with the mentor as its author; refusing it leaves a note the mentor reads. The text is the
 * mentor's own work, with no personal data of anyone else.
 *
 * @property int $mentor_id
 * @property int $career_id
 * @property string $title
 * @property string $intro
 * @property int $minutes
 * @property list<array<string, mixed>> $moments
 * @property list<string> $asks
 * @property list<array{kind: string, text: string}> $next_steps
 * @property string $status
 * @property ?string $note
 */
#[Guarded(['id'])]
class SimulationProposal extends Model
{
    /** @use HasFactory<SimulationProposalFactory> */
    use HasFactory;

    public const RECEIVED = 'received';

    public const ACCEPTED = 'accepted';

    public const REFUSED = 'refused';

    /** How many a mentor can have waiting at the same time: the team reads each one. */
    public const MAX_WAITING = 3;

    protected $attributes = ['status' => self::RECEIVED];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['moments' => 'array', 'asks' => 'array', 'next_steps' => 'array', 'minutes' => 'integer', 'reviewed_at' => 'datetime'];
    }

    /**
     * @return BelongsTo<Mentor, $this>
     */
    public function mentor(): BelongsTo
    {
        return $this->belongsTo(Mentor::class);
    }

    /**
     * @return BelongsTo<Career, $this>
     */
    public function career(): BelongsTo
    {
        return $this->belongsTo(Career::class);
    }
}
