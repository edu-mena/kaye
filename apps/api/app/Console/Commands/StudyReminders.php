<?php

namespace App\Console\Commands;

use App\Messaging\StudyReminders as Reminders;
use Illuminate\Console\Command;

/**
 * Starts the daily study reminders of the people whose study hour is now (scheduled hourly).
 */
class StudyReminders extends Command
{
    protected $signature = 'kaye:study-reminders';

    protected $description = 'Remind the people whose study hour is now and who did not study today';

    public function handle(Reminders $reminders): int
    {
        $this->info("Study reminders for {$reminders->run()} people.");

        return self::SUCCESS;
    }
}
