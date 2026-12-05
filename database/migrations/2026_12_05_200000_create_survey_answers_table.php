<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `survey_answers`: one person's answers to one in-app questionnaire, see docs/base-de-dados.md.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('survey_answers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('survey', 40);
            $table->string('goal', 200);
            $table->json('blockers');
            $table->string('next', 500)->nullable();
            $table->timestamps();
            $table->unique(['user_id', 'survey']);
            $table->index(['survey', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('survey_answers');
    }
};
