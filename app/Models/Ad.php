<?php

namespace App\Models;

use App\Models\Concerns\BelongsToCareer;
use App\Models\Concerns\FlushesPublicContent;
use App\Models\Concerns\SentByMentor;
use Database\Factories\AdFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * An offer announced by an institution or a mentor, with a link to their own site (ADR 0030): a course, a training,
 * applications. Public only once the team publishes it, until `ends_on`, always marked as an ad and never in the
 * recommendations, the test, the plan or the search. A minor never sees a mentor's.
 *
 * @property ?int $institution_id
 * @property ?int $mentor_id
 * @property ?int $career_id
 * @property string $title
 * @property string $body
 * @property string $url
 * @property Carbon $ends_on
 * @property string $status
 * @property ?string $note
 */
#[Guarded(['id'])]
class Ad extends Model
{
    /** @use HasFactory<AdFactory> */
    use BelongsToCareer, FlushesPublicContent, HasFactory, SentByMentor;

    public const RECEIVED = 'received';

    public const PUBLISHED = 'published';

    public const REFUSED = 'refused';

    public const MAX_WAITING = 3;

    /** The longest an ad stays up, in days. */
    public const MAX_DAYS = 90;

    protected $attributes = ['status' => self::RECEIVED];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['ends_on' => 'date', 'published_at' => 'datetime', 'reviewed_at' => 'datetime'];
    }

    /**
     * @return BelongsTo<Institution, $this>
     */
    public function institution(): BelongsTo
    {
        return $this->belongsTo(Institution::class);
    }
}
