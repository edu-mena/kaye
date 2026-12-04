<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `users.pseudonym`, `point_events` and `challenge_answers`: see docs/base-de-dados.md (ADR 0033).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            // Public, adults only. The collation ignores case, so "Ana_1" and "ana_1" are the same name.
            $table->string('pseudonym', 20)->nullable()->unique()->after('name');
            $table->timestamp('pseudonym_changed_at')->nullable()->after('pseudonym');
        });

        Schema::create('point_events', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('modality', 16);
            $table->unsignedInteger('points');
            $table->string('source', 32);
            $table->string('ref', 64);
            // The day in Angola (WAT), the one the daily cap and the weekly leagues count by.
            $table->date('day');
            $table->timestamps();
            // Giving points is idempotent: the same event counts once.
            $table->unique(['user_id', 'source', 'ref']);
            $table->index(['user_id', 'day']);
            $table->index(['modality', 'day']);
        });

        Schema::create('challenge_answers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('question', 96);
            $table->boolean('correct');
            $table->date('day');
            $table->timestamps();
            $table->index(['user_id', 'question']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('challenge_answers');
        Schema::dropIfExists('point_events');
        Schema::table('users', function (Blueprint $table): void {
            $table->dropUnique(['pseudonym']);
            $table->dropColumn(['pseudonym', 'pseudonym_changed_at']);
        });
    }
};
