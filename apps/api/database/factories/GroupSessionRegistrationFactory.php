<?php

namespace Database\Factories;

use App\Models\GroupSession;
use App\Models\GroupSessionRegistration;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<GroupSessionRegistration>
 */
class GroupSessionRegistrationFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return ['group_session_id' => GroupSession::factory(), 'user_id' => User::factory()];
    }
}
