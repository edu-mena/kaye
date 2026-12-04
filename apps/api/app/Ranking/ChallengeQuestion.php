<?php

namespace App\Ranking;

/**
 * A question of a daily challenge: what the person sees (never the answer) and, kept on the server, the answer.
 */
final readonly class ChallengeQuestion
{
    /**
     * @param  array<string, mixed>  $shown
     */
    public function __construct(
        public string $ref,
        public array $shown,
        public int $answer,
        public ?string $explanation = null,
    ) {}
}
