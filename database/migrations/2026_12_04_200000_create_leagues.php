<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `leagues` and `league_members`: the weekly leagues of the ranking, see docs/base-de-dados.md (ADR 0033).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leagues', function (Blueprint $table): void {
            $table->id();
            $table->string('modality', 16);
            // The Monday the week starts on, in Angola (WAT).
            $table->date('week');
            // 1 is the lowest level.
            $table->unsignedTinyInteger('tier');
            $table->timestamps();
            $table->index(['modality', 'week', 'tier']);
        });

        Schema::create('league_members', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('league_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            // Written when the week closes; during the week the points are summed from `point_events`.
            $table->unsignedInteger('points')->default(0);
            $table->timestamps();
            $table->unique(['league_id', 'user_id']);
            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('league_members');
        Schema::dropIfExists('leagues');
    }
};
