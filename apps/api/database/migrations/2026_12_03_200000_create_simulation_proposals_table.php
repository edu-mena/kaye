<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `simulation_proposals`: a working day a mentor wrote for one of their professions, waiting for the team (ADR 0030).
 * Accepting one creates a draft `Simulation`. See docs/base-de-dados.md.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('simulation_proposals', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('mentor_id')->constrained()->cascadeOnDelete();
            $table->foreignId('career_id')->constrained()->cascadeOnDelete();
            $table->string('title', 120);
            $table->text('intro');
            $table->unsignedTinyInteger('minutes');
            $table->json('moments');
            $table->json('asks');
            $table->json('next_steps');
            $table->string('status', 10)->default('received')->index();
            // What the team tells the mentor when it says no; the mentor reads it.
            $table->string('note', 300)->nullable();
            $table->foreignId('simulation_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('simulation_proposals');
    }
};
