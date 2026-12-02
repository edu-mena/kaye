<?php

namespace Database\Factories;

use App\Models\Career;
use App\Models\GroupSession;
use App\Models\Mentor;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<GroupSession>
 */
class GroupSessionFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'mentor_id' => Mentor::factory(),
            'career_id' => Career::factory(),
            'title' => 'Como é trabalhar numa enfermaria',
            'description' => 'Uma hora para perguntares tudo sobre o dia a dia, os turnos e como lá chegar.',
            'starts_at' => now()->addWeek()->setTime(18, 0),
            'minutes' => 60,
            'capacity' => 10,
        ];
    }

    /** Scheduled by the team, with the link of the call. */
    public function scheduled(): static
    {
        return $this->state(fn (): array => ['status' => GroupSession::SCHEDULED, 'meeting_url' => 'https://meet.google.com/kay-ses-sao']);
    }
}
