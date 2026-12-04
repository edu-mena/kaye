<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `users.study_hour`: the hour (Angola) of the daily study reminder, see docs/base-de-dados.md (ADR 0033).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->unsignedTinyInteger('study_hour')->nullable()->after('pseudonym_changed_at')->index();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropIndex(['study_hour']);
            $table->dropColumn('study_hour');
        });
    }
};
