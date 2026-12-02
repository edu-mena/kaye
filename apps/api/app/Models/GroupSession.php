<?php

namespace App\Models;

use App\Messaging\SessionReminders;
use App\Models\Concerns\BelongsToCareer;
use App\Models\Concerns\FlushesPublicContent;
use App\Models\Concerns\SentByMentor;
use Database\Factories\GroupSessionFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * A group conversation with a mentor about one of their professions (ADR 0030). The mentor proposes it; the team
 * schedules it with the link of a call the team creates (Kayé is always in the middle), refuses it or cancels it.
 * Only the people signed up see the link; the mentor sees how many they are, never who.
 *
 * @property int $mentor_id
 * @property int $career_id
 * @property string $title
 * @property string $description
 * @property Carbon $starts_at
 * @property int $minutes
 * @property int $capacity
 * @property string $status
 * @property ?string $note
 * @property ?string $meeting_url
 */
#[Guarded(['id'])]
class GroupSession extends Model
{
    /** @use HasFactory<GroupSessionFactory> */
    use BelongsToCareer, FlushesPublicContent, HasFactory, SentByMentor;

    public const RECEIVED = 'received';

    public const SCHEDULED = 'scheduled';

    public const REFUSED = 'refused';

    public const CANCELLED = 'cancelled';

    /** The rules for minors (docs/mentores.md): a group is at least three people, or someone of Kayé is there. */
    public const MIN_PEOPLE = 3;

    public const MAX_WAITING = 3;

    protected $attributes = ['status' => self::RECEIVED];

    protected static function booted(): void
    {
        // The people signed up learn that the team cancelled it.
        static::updated(function (self $session): void {
            if ($session->wasChanged('status') && $session->status === self::CANCELLED) {
                app(SessionReminders::class)->cancelled($session);
            }
        });
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'minutes' => 'integer',
            'capacity' => 'integer',
            'meeting_url' => 'encrypted',
            'reviewed_at' => 'datetime',
        ];
    }

    /**
     * @return HasMany<GroupSessionRegistration, $this>
     */
    public function registrations(): HasMany
    {
        return $this->hasMany(GroupSessionRegistration::class);
    }

    /** How many signed up: the count the query loaded (`withCount`), or one query. */
    public function registeredCount(): int
    {
        $loaded = $this->getAttribute('registrations_count');

        return is_numeric($loaded) ? (int) $loaded : $this->registrations()->count();
    }
}
