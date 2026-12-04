<?php

namespace Database\Factories;

use App\Models\PrepCompletion;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PrepCompletion>
 */
class PrepCompletionFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'subject' => 'matematica-engenharia',
            'topic' => fake()->unique()->bothify('t##'),
            'completed_on' => now()->toDateString(),
            'score' => 0.8,
        ];
    }
}
