<?php

namespace Tests;

use Throwable;

/** A queued job as a job middleware sees it, recording whether it was put back on the queue or failed. */
final class QueuedJobSpy
{
    public ?int $released = null;

    public ?Throwable $failed = null;

    public function release(int $seconds): void
    {
        $this->released = $seconds;
    }

    public function fail(Throwable $error): void
    {
        $this->failed = $error;
    }
}
