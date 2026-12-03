<?php

namespace Database\Factories;

use App\Models\Career;
use App\Models\Mentor;
use App\Models\SimulationProposal;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SimulationProposal>
 */
class SimulationProposalFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'mentor_id' => Mentor::factory(),
            'career_id' => Career::factory(),
            'title' => 'Um turno de enfermagem em Luanda',
            'intro' => 'Vive um turno de manhã numa enfermaria, desde a passagem de turno até ao fim do dia.',
            'minutes' => 10,
            'moments' => array_map(fn (int $number): array => [
                'id' => "m{$number}",
                'time' => sprintf('%02d:30', 6 + $number),
                'title' => "Momento {$number}",
                'text' => 'Chegas à enfermaria e recebes a passagem de turno da equipa da noite.',
            ], range(1, 5)),
            'asks' => ['Aguentar o ritmo de um turno inteiro.', 'Trabalhar com a equipa.'],
            'next_steps' => [['kind' => 'course', 'text' => 'Um curso médio de enfermagem.']],
        ];
    }
}
