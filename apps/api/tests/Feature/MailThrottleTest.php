<?php

namespace Tests\Feature;

use App\Enums\ConsentKind;
use App\Jobs\Middleware\ThrottleEmail;
use App\Jobs\SendDelivery;
use App\Mail\WaitlistConfirmation;
use App\Mail\Welcome;
use App\Models\Message;
use App\Models\MessageDelivery;
use App\Models\User;
use App\Models\WaitlistEntry;
use App\Support\Consents;
use DateTimeInterface;
use Illuminate\Console\Scheduling\Event;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Mail\SendQueuedMailable;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\Exception\UnexpectedResponseException;
use Tests\QueuedJobSpy;
use Tests\TestCase;
use Throwable;

/**
 * The Kayé emails on the queue against the hosting's SMTP limit (launch day, 1/12/2026: hundreds of waitlist
 * confirmations lost to "451 Ratelimit" after one try each, and a dead worker's lock that stopped the queue).
 */
class MailThrottleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        RateLimiter::clear(ThrottleEmail::KEY);
    }

    private function job(): QueuedJobSpy
    {
        return new QueuedJobSpy;
    }

    private function through(QueuedJobSpy $job, ?Throwable $error = null): bool
    {
        $ran = false;
        (new ThrottleEmail)->handle($job, function () use (&$ran, $error): void {
            $ran = true;
            if ($error !== null) {
                throw $error;
            }
        });

        return $ran;
    }

    public function test_a_queued_kaye_email_goes_through_the_throttle_and_retries_for_a_day(): void
    {
        Queue::fake();
        Mail::to('ana@example.com')->queue(new WaitlistConfirmation(WaitlistEntry::factory()->create()));

        Queue::assertPushed(SendQueuedMailable::class, function (SendQueuedMailable $job): bool {
            $retryUntil = $job->retryUntil();

            return collect($job->middleware)->contains(fn (object $middleware): bool => $middleware instanceof ThrottleEmail)
                && $job->maxExceptions === 3
                && $retryUntil instanceof DateTimeInterface
                && abs($retryUntil->getTimestamp() - now()->addDay()->getTimestamp()) < 5;
        });
    }

    public function test_under_the_hourly_limit_the_email_goes_and_counts(): void
    {
        $job = $this->job();

        $this->assertTrue($this->through($job));
        $this->assertNull($job->released);
        $this->assertSame(1, RateLimiter::attempts(ThrottleEmail::KEY));
    }

    public function test_over_the_hourly_limit_the_email_waits_instead_of_going(): void
    {
        config(['kaye.notices.hourly_limit.email' => 2]);
        $this->through($this->job());
        $this->through($this->job());

        $job = $this->job();
        $this->assertFalse($this->through($job));
        $this->assertNotNull($job->released);
        $this->assertGreaterThan(0, $job->released);
        $this->assertLessThanOrEqual(3601, $job->released);
        $this->assertNull($job->failed);
    }

    public function test_the_smtp_saying_later_puts_the_email_back_instead_of_losing_it(): void
    {
        $limited = new UnexpectedResponseException('Expected response code "250" but got code "451", with message "451 4.7.1 Ratelimit".', 451);
        $dropped = new TransportException('Connection to "ssl://smtp.hostinger.com:465" has been closed unexpectedly.');

        foreach ([$limited, $dropped] as $error) {
            $job = $this->job();
            $this->through($job, $error);

            $this->assertSame(ThrottleEmail::RETRY_SECONDS, $job->released);
            $this->assertNull($job->failed);
        }
    }

    public function test_a_permanent_refusal_fails_at_once(): void
    {
        $job = $this->job();
        $this->through($job, new UnexpectedResponseException('Expected response code "250" but got code "550", with message "550 mailbox unavailable".', 550));

        $this->assertNull($job->released);
        $this->assertInstanceOf(UnexpectedResponseException::class, $job->failed);
    }

    public function test_the_campaigns_leave_room_for_the_emails_already_sent_this_hour(): void
    {
        Mail::fake();
        config(['kaye.notices.hourly_limit.email' => 5]);
        foreach (range(1, 5) as $ignored) {
            Consents::grant(User::factory()->create(), ConsentKind::EmailService, '2026-12-01', 'app', null);
        }
        foreach (range(1, 3) as $ignored) {
            RateLimiter::hit(ThrottleEmail::KEY, 3600);
        }
        Message::factory()->sending()->create();

        $this->assertSame(0, Artisan::call('kaye:send-messages'));

        $this->assertSame(2, MessageDelivery::query()->count());
    }

    /** A failed job's payload, as the queue stores a mail. */
    private function failed(object $command): void
    {
        DB::table('failed_jobs')->insert([
            'uuid' => Str::uuid()->toString(),
            'connection' => 'database',
            'queue' => 'default',
            'payload' => json_encode(['displayName' => $command::class, 'data' => ['commandName' => $command::class, 'command' => serialize($command)]]),
            'exception' => 'Symfony\Component\Mailer\Exception\UnexpectedResponseException: 451 4.7.1 Ratelimit',
            'failed_at' => now(),
        ]);
    }

    public function test_the_failed_emails_go_back_on_the_queue_except_the_confirmed_and_the_gone(): void
    {
        Mail::fake();
        $waiting = ['ana@example.com' => WaitlistEntry::factory()->create(['email' => 'ana@example.com'])];
        $confirmed = WaitlistEntry::factory()->create(['email' => 'rui@example.com']);
        $gone = WaitlistEntry::factory()->create(['email' => 'eva@example.com']);
        $welcomed = WaitlistEntry::factory()->confirmed()->create(['email' => 'ze@example.com']);
        foreach ([...$waiting, 'rui@example.com' => $confirmed, 'eva@example.com' => $gone] as $email => $entry) {
            $this->failed(new SendQueuedMailable((new WaitlistConfirmation($entry))->to($email)));
        }
        $this->failed(new SendQueuedMailable((new Welcome($welcomed))->to('ze@example.com')));
        $this->failed(new SendDelivery(123));
        $confirmed->update(['confirmed_at' => now()]);
        $gone->delete();

        $this->assertSame(0, Artisan::call('kaye:requeue-failed-mail', ['--dry-run' => true]));
        $this->assertStringContainsString('[dry run] Back on the queue: 2; already confirmed: 1; person gone: 1.', Artisan::output());
        Mail::assertNothingQueued();
        $this->assertSame(5, DB::table('failed_jobs')->count());

        $this->assertSame(0, Artisan::call('kaye:requeue-failed-mail'));

        Mail::assertQueued(WaitlistConfirmation::class, fn (WaitlistConfirmation $mail): bool => $mail->hasTo('ana@example.com'));
        Mail::assertQueued(Welcome::class, fn (Welcome $mail): bool => $mail->hasTo('ze@example.com'));
        Mail::assertQueuedCount(2);
        // Only the campaign delivery is left: it is not an email of this kind.
        $this->assertSame(1, DB::table('failed_jobs')->count());
    }

    public function test_the_queue_and_the_messages_lock_for_two_minutes_not_a_day(): void
    {
        $events = collect(app(Schedule::class)->events());
        foreach (['queue:work', 'kaye:send-messages'] as $command) {
            $event = $events->first(fn (Event $event): bool => str_contains((string) $event->command, $command));
            $this->assertNotNull($event, "{$command} is not scheduled");
            $this->assertTrue($event->withoutOverlapping);
            $this->assertSame(2, $event->expiresAt, $command);
        }
    }
}
