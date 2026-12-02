<?php

namespace App\Models;

use App\Models\Concerns\BelongsToCareer;
use App\Models\Concerns\FlushesPublicContent;
use Database\Factories\MentorPostFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * A short text a mentor writes about one of their professions (ADR 0030), as "what I wish I had known at 18". It
 * is public only once the team publishes it, and only while the mentor is on the list. Any change clears the cached
 * public answers, as the content does.
 *
 * @property int $mentor_id
 * @property int $career_id
 * @property string $title
 * @property string $body
 * @property string $status
 * @property ?string $note
 * @property ?Carbon $published_at
 */
#[Guarded(['id'])]
class MentorPost extends Model
{
    /** @use HasFactory<MentorPostFactory> */
    use BelongsToCareer, FlushesPublicContent, HasFactory;

    public const RECEIVED = 'received';

    public const PUBLISHED = 'published';

    public const REFUSED = 'refused';

    /** How many a mentor can have waiting at the same time: the team reads each one. */
    public const MAX_WAITING = 3;

    protected $attributes = ['status' => self::RECEIVED];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['published_at' => 'datetime', 'reviewed_at' => 'datetime'];
    }

    /**
     * @return BelongsTo<Mentor, $this>
     */
    public function mentor(): BelongsTo
    {
        return $this->belongsTo(Mentor::class);
    }
}
