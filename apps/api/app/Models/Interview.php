<?php

namespace App\Models;

use App\Models\Concerns\BelongsToUser;
use App\Models\Concerns\SentForReview;
use Database\Factories\InterviewFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;

/**
 * An interview practice sent for review (value offer, 2.2.1). `candidate` (name, birth year, contact) is
 * encrypted at rest, and the whole row goes after 12 months (`model:prune`, scheduled in routes/console.php).
 *
 * @property string $public_id
 * @property string $area
 * @property ?string $career_slug
 * @property ?string $career_name
 * @property string $locale
 * @property Carbon $started_at
 * @property list<array<string, mixed>> $answers
 * @property string $status
 * @property Carbon $created_at
 */
#[Guarded(['id'])]
class Interview extends Model
{
    /** @use HasFactory<InterviewFactory> */
    use BelongsToUser, HasFactory, SentForReview;

    protected $attributes = [
        'status' => 'received',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'started_at' => 'datetime',
            'candidate' => 'encrypted:array',
            'answers' => 'array',
            'reviewed_at' => 'datetime',
        ];
    }

    /**
     * What a mentor wrote about it (ADR 0030), if anyone has.
     *
     * @return HasOne<InterviewReview, $this>
     */
    public function review(): HasOne
    {
        return $this->hasOne(InterviewReview::class);
    }
}
