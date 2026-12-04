<?php

namespace Database\Factories;

use App\Models\League;
use App\Ranking\Leagues;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<League>
 */
class LeagueFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return ['modality' => 'math', 'week' => Leagues::currentWeek(), 'tier' => Leagues::LOWEST_TIER];
    }
}
