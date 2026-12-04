<?php

namespace App\Console\Commands;

use App\Enums\Modality;
use App\Ranking\Leagues as Ranking;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * Closes last week's leagues (5 up, 5 down) and places last week's players in this week's (scheduled on Mondays
 * at 00:05 in Angola, ADR 0033). Running it twice in a week changes nothing.
 */
class Leagues extends Command
{
    protected $signature = 'kaye:leagues';

    protected $description = 'Close last week\'s leagues and start this week\'s';

    public function handle(Ranking $leagues): int
    {
        $week = Ranking::currentWeek();
        $previous = Carbon::parse($week)->subWeek()->toDateString();
        foreach (Modality::cases() as $modality) {
            $placed = DB::transaction(fn (): int => $leagues->distribute($modality, $week, $leagues->close($modality, $previous)));
            $this->info("{$modality->value}: {$placed} placed in the week of {$week}.");
        }

        return self::SUCCESS;
    }
}
