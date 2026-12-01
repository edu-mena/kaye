<?php

namespace App\Jobs\Middleware;

use Closure;
use Illuminate\Contracts\Queue\Job;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\RateLimiter;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

/**
 * Every queued Kayé email (NoticeMail) goes through here, so the hosting's SMTP is not flooded: on launch day
 * (1/12/2026) Hostinger refused hundreds of waitlist confirmations with "451 Ratelimit" and each one was lost
 * after a single try.
 *
 * - At most MAIL_HOURLY_LIMIT per hour, shared with the campaigns (Sender takes these from its budget); over it,
 *   the email waits on the queue until the hour has room.
 * - A refusal that says "later" (4xx, or the connection dropping) puts it back on the queue for RETRY_SECONDS,
 *   until the mail's retryUntil (a day). A permanent one (5xx) fails it at once: retrying will not help.
 */
final class ThrottleEmail
{
    public const KEY = 'kaye.mail.notices';

    public const RETRY_SECONDS = 900;

    /**
     * @param  object{job?: Job|null}  $job  the queued mail (SendQueuedMailable, with InteractsWithQueue)
     */
    public function handle(object $job, Closure $next): void
    {
        $limit = Config::integer('kaye.notices.hourly_limit.email');
        if (RateLimiter::tooManyAttempts(self::KEY, $limit)) {
            $this->release($job, RateLimiter::availableIn(self::KEY) + 1);

            return;
        }
        RateLimiter::hit(self::KEY, 3600);

        try {
            $next($job);
        } catch (TransportExceptionInterface $error) {
            if (! self::isTemporary($error)) {
                $this->fail($job, $error);

                return;
            }
            $this->release($job, self::RETRY_SECONDS);
        }
    }

    /** SMTP 4xx says "try later"; code 0 is a connection that failed or dropped before any answer. */
    public static function isTemporary(TransportExceptionInterface $error): bool
    {
        $code = $error->getCode();

        return $code === 0 || ($code >= 400 && $code < 500);
    }

    private function release(object $job, int $seconds): void
    {
        if (method_exists($job, 'release')) {
            $job->release($seconds);
        }
    }

    private function fail(object $job, TransportExceptionInterface $error): void
    {
        if (method_exists($job, 'fail')) {
            $job->fail($error);
        }
    }
}
