<?php

namespace Database\Factories;

use App\Models\Interview;
use App\Models\InterviewReview;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<InterviewReview>
 */
class InterviewReviewFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'interview_id' => Interview::factory(),
            'mentor_name' => fake()->name(),
            'mentor_role' => fake()->jobTitle(),
            'score' => 4,
            'comment' => 'Boa estrutura nas respostas; falta dar um exemplo concreto da tua experiência.',
        ];
    }
}
