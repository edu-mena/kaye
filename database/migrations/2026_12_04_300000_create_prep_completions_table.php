<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `prep_completions`: the topics of the Preparação finished on the account, see docs/base-de-dados.md (ADR 0033).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('prep_completions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('subject', 60);
            $table->string('topic', 20);
            $table->date('completed_on');
            $table->decimal('score', 4, 3)->nullable();
            $table->timestamps();
            $table->unique(['user_id', 'subject', 'topic']);
            $table->index(['user_id', 'completed_on']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prep_completions');
    }
};
