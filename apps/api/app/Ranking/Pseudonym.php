<?php

namespace App\Ranking;

use Illuminate\Support\Str;

/**
 * The public name in the ranking (ADR 0033): 3 to 20 letters, digits or `_`, and none of a short list of words
 * (insults, and names that pass for the team). Simple on purpose: a report and the panel deal with the rest.
 */
final class Pseudonym
{
    public const PATTERN = '/^[A-Za-z0-9_]{3,20}$/';

    /** Days before the name can change again. */
    public const CHANGE_EVERY_DAYS = 30;

    /** Lowercase, at least 4 letters (a shorter one would match inside innocent words). */
    private const FORBIDDEN = [
        'admin', 'kaye', 'moderador', 'moderator', 'suporte', 'support', 'oficial', 'official', 'staff',
        'puta', 'caralho', 'foda', 'merda', 'porra', 'cabrao', 'buceta', 'paneleiro', 'viado',
        'fuck', 'shit', 'bitch', 'nigga', 'nigger', 'whore',
        'merde', 'salope', 'putain', 'connard', 'encule',
        'hitler', 'nazi',
    ];

    /** Digits that stand for letters, so "4dm1n" is caught as "admin". */
    private const LOOKALIKES = ['0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '7' => 't', '_' => ''];

    public static function isForbidden(string $pseudonym): bool
    {
        $plain = strtr(Str::lower($pseudonym), self::LOOKALIKES);

        return Str::contains($plain, self::FORBIDDEN);
    }
}
