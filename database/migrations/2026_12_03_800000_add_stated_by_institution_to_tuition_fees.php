<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * A fee the institution itself stated, which a reviewer approved (ADR 0032): the app says so, and the import
 * leaves it alone.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tuition_fees', function (Blueprint $table): void {
            $table->boolean('stated_by_institution')->default(false)->after('academic_year');
        });
    }

    public function down(): void
    {
        Schema::table('tuition_fees', function (Blueprint $table): void {
            $table->dropColumn('stated_by_institution');
        });
    }
};
