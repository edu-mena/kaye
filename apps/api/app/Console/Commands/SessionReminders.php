<?php

namespace App\Console\Commands;

use App\Messaging\SessionReminders as Reminders;
use Illuminate\Console\Command;

/**
 * Starts the reminders of the group sessions: the day before and a little before (scheduled hourly).
 */
class SessionReminders extends Command
{
    protected $signature = 'kaye:session-reminders';

    protected $description = 'Remind the people signed up for a group session, the day before and a little before';

    public function handle(Reminders $reminders): int
    {
        $this->info("Reminders for {$reminders->run()} sessions.");

        return self::SUCCESS;
    }
}
