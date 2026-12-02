<?php

namespace App\Policies;

use App\Enums\StaffPermission;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

/**
 * What the mentors send to the team (posts, proposals of simulations, group sessions, ADR 0030): the editors read it
 * and decide; the text never changes in the panel, and nobody writes one there.
 */
class MentorWorkPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(StaffPermission::ContentEdit->value);
    }

    public function view(User $user, Model $record): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return false;
    }

    /** Deciding: accepting, publishing, scheduling, refusing or cancelling. */
    public function update(User $user, Model $record): bool
    {
        return $this->viewAny($user);
    }

    public function delete(User $user, Model $record): bool
    {
        return $user->can(StaffPermission::ContentDelete->value);
    }
}
