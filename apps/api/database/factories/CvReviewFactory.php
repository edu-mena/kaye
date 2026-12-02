<?php

namespace Database\Factories;

use App\Models\CvReview;
use App\Models\CvSubmission;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CvReview>
 */
class CvReviewFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'cv_submission_id' => CvSubmission::factory(),
            'mentor_name' => fake()->name(),
            'mentor_role' => fake()->jobTitle(),
            'score' => 4,
            'comment' => 'O resumo é claro; põe números nos resultados da experiência.',
        ];
    }
}
