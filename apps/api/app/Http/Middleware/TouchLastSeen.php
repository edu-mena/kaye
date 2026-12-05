<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Notes the day a signed-in person used the app (`users.last_seen_at`), for the active counts on the dashboard.
 * At most one write per person per day, and without touching `updated_at`: the login (`last_login_at`) says
 * nothing about use, because the session lasts for weeks.
 */
class TouchLastSeen
{
    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        $user = $request->user();
        if ($user instanceof User && ($user->last_seen_at === null || $user->last_seen_at->lt(now()->startOfDay()))) {
            $now = now();
            User::query()->whereKey($user->getKey())->toBase()->update(['last_seen_at' => $now]);
            $user->setRawAttributes([...$user->getAttributes(), 'last_seen_at' => $now], sync: true);
        }

        return $response;
    }
}
