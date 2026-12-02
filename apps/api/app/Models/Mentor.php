<?php

namespace App\Models;

use App\Models\Concerns\HasContentStatus;
use App\Models\Concerns\LinksToCareers;
use App\Models\Concerns\LogsContentChanges;
use Database\Factories\MentorFactory;
use Illuminate\Database\Eloquent\Attributes\Guarded;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Spatie\Translatable\HasTranslations;

/**
 * An approved volunteer mentor (Mentor). See `mentors` in docs/base-de-dados.md.
 */
#[Guarded(['id'])]
class Mentor extends Model
{
    /** @use HasFactory<MentorFactory> */
    use HasContentStatus, HasFactory, HasTranslations, LinksToCareers, LogsContentChanges;

    /**
     * Stored as {"pt": …, "en": …, "fr": …}; a missing language falls back to Portuguese.
     *
     * @var list<string>
     */
    public array $translatable = ['bio'];

    /**
     * The account linked to this mentor, at most one (`mentor_accounts`, ADR 0030).
     *
     * @return BelongsToMany<User, $this>
     */
    public function accounts(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'mentor_accounts')->withTimestamps();
    }

    public function mentorAccount(): ?User
    {
        return $this->accounts()->first();
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'languages' => 'array',
            'consent_at' => 'date',
        ];
    }
}
