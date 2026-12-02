<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `cv_submissions` and `cv_reviews`: a CV sent to a mentor and what the mentor wrote about it (ADR 0030). The CV is
 * stored without the contact and the links, and encrypted. See docs/base-de-dados.md.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cv_submissions', function (Blueprint $table): void {
            $table->id();
            $table->string('public_id', 16)->unique();
            $table->string('career_slug', 120)->index();
            $table->string('career_name', 120);
            $table->string('locale', 5);
            // First name, birth year and whether the guardian knows: nothing to contact the person with.
            $table->text('candidate');
            $table->longText('cv');
            $table->string('status', 10)->default('received')->index();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('cv_reviews', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('cv_submission_id')->unique()->constrained()->cascadeOnDelete();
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
        Schema::dropIfExists('cv_reviews');
        Schema::dropIfExists('cv_submissions');
    }
};
