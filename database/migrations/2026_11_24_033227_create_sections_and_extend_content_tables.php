<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Section (bagian) di peta game: sebelumnya tertulis manual di Dashboard.jsx
        Schema::create('sections', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->unsignedInteger('order')->default(1);
            $table->string('theme', 20)->default('forest'); // kunci tema warna dan wallpaper
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::table('units', function (Blueprint $table) {
            $table->foreignId('section_id')->nullable()->constrained('sections')->nullOnDelete();
            $table->string('icon', 60)->nullable(); // nama ikon; kosong = otomatis
            $table->boolean('is_published')->default(true);
        });

        Schema::table('questions', function (Blueprint $table) {
            $table->text('explanation')->nullable(); // penjelasan yang tampil setelah menjawab
            $table->string('reference', 500)->nullable(); // sumber fakta
        });
    }

    public function down(): void
    {
        Schema::table('questions', function (Blueprint $table) {
            $table->dropColumn(['explanation', 'reference']);
        });

        Schema::table('units', function (Blueprint $table) {
            $table->dropConstrainedForeignId('section_id');
            $table->dropColumn(['icon', 'is_published']);
        });

        Schema::dropIfExists('sections');
    }
};