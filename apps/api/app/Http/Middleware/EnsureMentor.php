<?php

namespace App\Http\Middleware;

use App\Models\Mentor;
use App\Models\User;

/**
 * Only an active mentor (`User::mentorProfile()`): linked by the team to a published mentor, and an adult. A mentor
 * who leaves the list loses access at once.
 */
class EnsureMentor extends EnsureProfile
{
    protected function profile(User $user): ?Mentor
    {
        return $user->mentorProfile();
    }
}
