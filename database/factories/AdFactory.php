<?php

namespace Database\Factories;

use App\Models\Ad;
use App\Models\Institution;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Ad>
 */
class AdFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'institution_id' => Institution::factory(),
            'title' => 'Candidaturas abertas: curso de enfermagem',
            'body' => 'O curso médio de enfermagem abre candidaturas para o próximo ano lectivo.',
            'url' => 'https://exemplo.ao/candidaturas',
            'ends_on' => now()->addMonth()->toDateString(),
        ];
    }

    public function published(): static
    {
        return $this->state(fn (): array => ['status' => Ad::PUBLISHED, 'published_at' => now()]);
    }
}
