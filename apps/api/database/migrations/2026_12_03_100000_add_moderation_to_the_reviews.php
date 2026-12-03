<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * `moderation` on `interview_reviews` and `cv_reviews` (ADR 0030): `held` until the team approves it (a review of a
 * minor's work), `visible` when the person can read it. What already exists was visible.
 */
return new class extends Migration
{
    public function up(): void
    {
        foreach (['interview_reviews', 'cv_reviews'] as $table) {
            Schema::table($table, function (Blueprint $table): void {
                $table->string('moderation', 8)->default('visible')->index()->after('comment');
                $table->foreignId('moderated_by')->nullable()->after('moderation')->constrained('users')->nullOnDelete();
                $table->timestamp('moderated_at')->nullable()->after('moderated_by');
            });
        }
    }

    public function down(): void
    {
        foreach (['interview_reviews', 'cv_reviews'] as $table) {
            Schema::table($table, function (Blueprint $table): void {
                $table->dropConstrainedForeignId('moderated_by');
                $table->dropColumn(['moderation', 'moderated_at']);
            });
        }
    }
};
