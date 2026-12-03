<?php

namespace App\Http\Middleware;

use App\Models\User;
use App\Support\Submission;
use Closure;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Only an account the team linked to what it speaks for (ADR 0030): a mentor or an institution. Anyone else gets
 * 403 `forbidden`, and the access ends with the next request when the link or the row does.
 */
abstract class EnsureProfile
{
    /** What this account speaks for, or null when it does not (anymore). */
    abstract protected function profile(User $user): ?Model;

    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (! $user instanceof User || $this->profile($user) === null) {
            return Submission::json(['error' => 'forbidden'], 403);
        }

        return $next($request);
    }
}
