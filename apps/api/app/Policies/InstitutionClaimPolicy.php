<?php

namespace App\Policies;

use App\Enums\StaffPermission;
use App\Models\InstitutionClaim;
use App\Models\User;

/**
 * The asks to speak for an institution (ADR 0031): who manages the team checks and decides, because accepting
 * links an account. Nobody writes one in the panel.
 */
class InstitutionClaimPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(StaffPermission::StaffManage->value);
    }

    public function view(User $user, InstitutionClaim $claim): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return false;
    }

    public function update(User $user, InstitutionClaim $claim): bool
    {
        return $this->viewAny($user);
    }

    public function delete(User $user, InstitutionClaim $claim): bool
    {
        return $this->viewAny($user);
    }
}
