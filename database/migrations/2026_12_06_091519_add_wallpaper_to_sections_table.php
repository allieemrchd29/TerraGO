<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sections', function (Blueprint $table) {
            // lokasi gambar wallpaper (relatif terhadap folder public), kosong = pakai tema bawaan
            $table->string('wallpaper_path')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('sections', function (Blueprint $table) {
            $table->dropColumn('wallpaper_path');
        });
    }
};