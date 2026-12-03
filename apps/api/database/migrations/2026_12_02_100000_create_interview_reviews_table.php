<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `interview_reviews`: what a mentor wrote about an interview practice (ADR 0030). See docs/base-de-dados.md.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('interview_reviews', function (Blueprint $table): void {
            $table->id();
            // One review per interview; it goes with the interview (12 months).
            $table->foreignId('interview_id')->unique()->constrained()->cascadeOnDelete();
            // The mentor can leave the list; what was said and who said it stay, as the person saw them.
            $table->foreignId('mentor_id')->nullable()->constrained()->nullOnDelete();
            $table->string('mentor_name', 120);
            $table->string('mentor_role', 120);
            $table->unsignedTinyInteger('score');
            $table->text('comment');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('interview_reviews');
    }
};
