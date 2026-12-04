<?php

namespace Database\Factories;

use App\Models\PointEvent;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PointEvent>
 */
class PointEventFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $day = now('Africa/Luanda')->toDateString();

        return [
            'user_id' => User::factory(),
            'modality' => 'math',
            'points' => 60,
            'source' => PointEvent::DAILY_CHALLENGE,
            'ref' => 'math:'.$day,
            'day' => $day,
        ];
    }
}
