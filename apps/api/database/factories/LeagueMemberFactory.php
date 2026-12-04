<?php

namespace Database\Factories;

use App\Models\League;
use App\Models\LeagueMember;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<LeagueMember>
 */
class LeagueMemberFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return ['league_id' => League::factory(), 'user_id' => User::factory(), 'points' => 0];
    }
}
