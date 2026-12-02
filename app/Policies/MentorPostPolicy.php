<?php

namespace App\Policies;

use App\Enums\StaffPermission;
use App\Models\MentorPost;
use App\Models\User;

/**
 * The mentors' posts: the editors read them and publish or refuse; the text itself never changes in the panel, and
 * nobody writes one there.
 */
class MentorPostPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(StaffPermission::ContentEdit->value);
    }

    public function view(User $user, MentorPost $post): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return false;
    }

    /** Publishing, refusing or taking down. */
    public function update(User $user, MentorPost $post): bool
    {
        return $this->viewAny($user);
    }

    public function delete(User $user, MentorPost $post): bool
    {
        return $user->can(StaffPermission::ContentDelete->value);
    }
}
