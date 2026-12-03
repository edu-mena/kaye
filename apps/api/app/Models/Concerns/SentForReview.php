<?php

namespace App\Models\Concerns;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\MassPrunable;

/**
 * A person's work sent to the mentors (ADR 0030), an interview practice or a CV: the candidate (encrypted) says the
 * birth year, the rules for minors fail closed without it, and the whole row goes after `KEPT_MONTHS`
 * (`model:prune`, through `MassPrunable`).
 *
 * @property array<string, mixed> $candidate
 */
trait SentForReview
{
    use MassPrunable;

    public const KEPT_MONTHS = 12;

    /** Under 18 when sent. Without a birth year it counts as a minor: the rules fail closed. */
    public function candidateIsMinor(): bool
    {
        $year = $this->candidate['birthYear'] ?? null;

        return ! is_int($year) || now()->year - $year < User::ADULT_AGE;
    }

    /**
     * @return Builder<static>
     */
    public function prunable(): Builder
    {
        return static::query()->where('created_at', '<', now()->subMonths(self::KEPT_MONTHS));
    }
}
