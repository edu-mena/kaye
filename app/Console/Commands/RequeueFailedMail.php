<?php

namespace App\Console\Commands;

use App\Mail\NoticeMail;
use App\Mail\WaitlistConfirmation;
use Illuminate\Console\Command;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Mail\SendQueuedMailable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

/**
 * Puts the Kayé emails that failed back on the queue, through the hourly limit and the retries (ThrottleEmail).
 * `queue:retry` would retry them as they were, all at once and with one try each: on launch day (1/12/2026) that
 * meant losing them again to the hosting's "451 Ratelimit". Skipped: a confirmation for someone who has confirmed
 * since, and an email whose person no longer exists. Other failed jobs are left as they are.
 */
class RequeueFailedMail extends Command
{
    protected $signature = 'kaye:requeue-failed-mail {--dry-run : Only count what would go back on the queue}';

    protected $description = 'Queue again the Kayé emails that failed, within the hourly limit';

    public function handle(): int
    {
        $dry = (bool) $this->option('dry-run');
        $counts = ['requeued' => 0, 'confirmed' => 0, 'gone' => 0];

        foreach (DB::table('failed_jobs')->orderBy('id')->pluck('payload', 'id') as $id => $payload) {
            try {
                $mail = is_string($payload) ? $this->mailOf($payload) : null;
            } catch (ModelNotFoundException) {
                $counts['gone']++;
                $dry || DB::table('failed_jobs')->delete($id);

                continue;
            }
            if ($mail === null) {
                continue;
            }
            if ($mail instanceof WaitlistConfirmation && $mail->entry->confirmed_at !== null) {
                $counts['confirmed']++;
                $dry || DB::table('failed_jobs')->delete($id);

                continue;
            }
            if (! $dry) {
                Mail::queue($mail);
                DB::table('failed_jobs')->delete($id);
            }
            $counts['requeued']++;
        }

        $this->info(($dry ? '[dry run] ' : '')."Back on the queue: {$counts['requeued']}; already confirmed: {$counts['confirmed']}; person gone: {$counts['gone']}.");

        return self::SUCCESS;
    }

    /**
     * The Kayé email in a failed job's payload, or null when it holds something else.
     *
     * @throws ModelNotFoundException when the person it was for no longer exists
     */
    private function mailOf(string $payload): ?NoticeMail
    {
        $data = json_decode($payload, true);
        $job = is_array($data) ? ($data['data'] ?? null) : null;
        if (! is_array($job) || ($job['commandName'] ?? null) !== SendQueuedMailable::class || ! is_string($job['command'] ?? null)) {
            return null;
        }
        $command = unserialize($job['command']);

        return $command instanceof SendQueuedMailable && $command->mailable instanceof NoticeMail ? $command->mailable : null;
    }
}
