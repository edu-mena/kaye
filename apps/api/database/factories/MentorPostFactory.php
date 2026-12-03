<?php

namespace Database\Factories;

use App\Models\Career;
use App\Models\Mentor;
use App\Models\MentorPost;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MentorPost>
 */
class MentorPostFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'mentor_id' => Mentor::factory(),
            'career_id' => Career::factory(),
            'title' => 'O que eu queria saber aos 18',
            'body' => 'Que o primeiro estágio conta mais do que a nota final. Procura cedo, mesmo sem pagamento, e aprende com quem já faz.',
        ];
    }

    public function published(): static
    {
        return $this->state(fn (): array => ['status' => MentorPost::PUBLISHED, 'published_at' => now()]);
    }
}
