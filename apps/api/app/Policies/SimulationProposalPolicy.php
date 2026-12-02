<?php

namespace App\Policies;

use App\Enums\StaffPermission;
use App\Models\SimulationProposal;
use App\Models\User;

/**
 * The proposals of the mentors: the editors read them and decide (accepting writes a draft simulation, which a
 * reviewer then publishes). The text itself never changes here, and nobody writes one in the panel.
 */
class SimulationProposalPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(StaffPermission::ContentEdit->value);
    }

    public function view(User $user, SimulationProposal $proposal): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return false;
    }

    /** Accepting or refusing. */
    public function update(User $user, SimulationProposal $proposal): bool
    {
        return $this->viewAny($user);
    }

    public function delete(User $user, SimulationProposal $proposal): bool
    {
        return $user->can(StaffPermission::ContentDelete->value);
    }
}
