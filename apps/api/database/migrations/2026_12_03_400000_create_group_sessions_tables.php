<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `group_sessions` and `group_session_registrations`: a group conversation a mentor proposes and the Kayé team
 * schedules, with the link of a call the team creates, and who signed up (ADR 0030). See docs/base-de-dados.md.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('group_sessions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('mentor_id')->constrained()->cascadeOnDelete();
            $table->foreignId('career_id')->constrained()->cascadeOnDelete();
            $table->string('title', 120);
            $table->text('description');
            $table->timestamp('starts_at')->index();
            $table->unsignedTinyInteger('minutes');
            $table->unsignedTinyInteger('capacity');
            $table->string('status', 10)->default('received')->index();
            $table->string('note', 300)->nullable();
            // The call the team creates: only the people signed up see it.
            $table->text('meeting_url')->nullable();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->timestamps();
        });

        Schema::create('group_session_registrations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('group_session_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamps();
            $table->unique(['group_session_id', 'user_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('group_session_registrations');
        Schema::dropIfExists('group_sessions');
    }
};
