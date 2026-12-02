<?php

namespace App\Http\Middleware;

use App\Models\User;
use App\Support\Submission;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Only an account that is an active mentor (`User::mentorProfile()`): linked by the team to a published
 * mentor, and an adult (ADR 0030). Anyone else gets 403, so a mentor who leaves the list loses access at once.
 */
class EnsureMentor
{
    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (! $user instanceof User || $user->mentorProfile() === null) {
            return Submission::json(['error' => 'forbidden'], 403);
        }

        return $next($request);
    }
}
