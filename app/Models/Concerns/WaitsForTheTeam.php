<?php

namespace App\Models\Concerns;

/**
 * Work sent to the team that waits to be read (ADR 0030): a mentor's post, proposal or session, an ad. It starts
 * `received`; the team publishes, accepts or schedules it, or refuses it with a note. Each author has at most
 * `MAX_WAITING` waiting, so the team can read each one.
 */
trait WaitsForTheTeam
{
    public const RECEIVED = 'received';

    public const REFUSED = 'refused';

    public const MAX_WAITING = 3;

    public function initializeWaitsForTheTeam(): void
    {
        // Same default as the column, so a new row has it before a reload.
        $this->attributes += ['status' => self::RECEIVED];
    }
}
