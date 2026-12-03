<?php

namespace Database\Factories;

use App\Models\Institution;
use App\Models\InstitutionClaim;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<InstitutionClaim>
 */
class InstitutionClaimFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'institution_id' => Institution::factory(),
            'user_id' => User::factory(),
            'role' => 'Responsável pela comunicação',
            'message' => 'Trabalho no gabinete de comunicação e atualizo o site da instituição.',
        ];
    }
}
