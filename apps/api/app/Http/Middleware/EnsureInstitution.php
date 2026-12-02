<?php

namespace App\Http\Middleware;

use App\Models\Institution;
use App\Models\User;

/**
 * Only an account that speaks for an institution (`User::institutionProfile()`): linked by the team to a real,
 * published institution, and an adult.
 */
class EnsureInstitution extends EnsureProfile
{
    protected function profile(User $user): ?Institution
    {
        return $user->institutionProfile();
    }
}
