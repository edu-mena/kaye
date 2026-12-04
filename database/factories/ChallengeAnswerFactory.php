<?php

namespace Database\Factories;

use App\Models\ChallengeAnswer;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ChallengeAnswer>
 */
class ChallengeAnswerFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'question' => 'exam:'.fake()->slug(2),
            'correct' => true,
            'day' => now('Africa/Luanda')->toDateString(),
        ];
    }
}
