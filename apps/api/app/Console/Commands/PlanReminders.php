<?php

namespace App\Console\Commands;

use App\Messaging\PlanReminders as Reminders;
use Illuminate\Console\Command;

/**
 * Starts the weekly reminders of "O meu plano" (scheduled on Mondays).
 */
class PlanReminders extends Command
{
    protected $signature = 'kaye:plan-reminders';

    protected $description = 'Remind people whose plan had no step ticked in a week';

    public function handle(Reminders $reminders): int
    {
        $this->info("Plan reminders for {$reminders->run()} careers.");

        return self::SUCCESS;
    }
}
