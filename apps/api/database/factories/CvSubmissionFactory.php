<?php

namespace Database\Factories;

use App\Models\CvSubmission;
use App\Support\Submission;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CvSubmission>
 */
class CvSubmissionFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'public_id' => Submission::randomId(),
            'career_slug' => 'enfermeiro',
            'career_name' => 'Enfermeiro',
            'locale' => 'pt',
            'candidate' => ['firstName' => 'Carlos', 'birthYear' => 2000, 'guardianInformed' => false],
            'cv' => [
                'headline' => 'Enfermeiro',
                'summary' => 'Dois anos em enfermaria.',
                'experience' => [['title' => 'Enfermeiro', 'place' => 'Clínica Sagrada Esperança', 'period' => '2024-2026', 'description' => 'Cuidados gerais.']],
                'education' => [],
                'projects' => [],
                'certifications' => [],
                'skills' => ['Triagem'],
                'languages' => ['Português'],
            ],
        ];
    }
}
