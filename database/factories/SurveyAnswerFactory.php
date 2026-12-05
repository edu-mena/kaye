<?php

namespace Database\Factories;

use App\Models\SurveyAnswer;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SurveyAnswer>
 */
class SurveyAnswerFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'survey' => 'founders-2026-12',
            'goal' => 'Enfermeira',
            'blockers' => ['money', 'exams'],
            'next' => 'Um Kurso de Biologia',
        ];
    }
}
