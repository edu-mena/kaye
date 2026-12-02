<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The person who got a review can report it once (ADR 0030): why, a few words for the team, and when. The review is
 * held until the team reads it.
 */
return new class extends Migration
{
    public function up(): void
    {
        foreach (['interview_reviews', 'cv_reviews'] as $table) {
            Schema::table($table, function (Blueprint $table): void {
                $table->string('report_reason', 10)->nullable()->after('moderated_at');
                $table->string('report_text', 300)->nullable()->after('report_reason');
                $table->timestamp('reported_at')->nullable()->index()->after('report_text');
            });
        }
    }

    public function down(): void
    {
        foreach (['interview_reviews', 'cv_reviews'] as $table) {
            Schema::table($table, function (Blueprint $table): void {
                $table->dropColumn(['report_reason', 'report_text', 'reported_at']);
            });
        }
    }
};
