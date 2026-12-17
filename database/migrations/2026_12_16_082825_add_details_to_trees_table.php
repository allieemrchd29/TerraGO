<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('trees', function (Blueprint $table) {
            $table->text('description')->nullable(); // deskripsi singkat jenis pohon
            $table->string('source_note', 500)->nullable(); // sumber angka serapan karbon (jurnal, laporan, dan sebagainya)
            $table->boolean('is_active')->default(true); // false = disembunyikan dari katalog (pohon pemain tetap ada)
        });
    }

    public function down(): void
    {
        Schema::table('trees', function (Blueprint $table) {
            $table->dropColumn(['description', 'source_note', 'is_active']);
        });
    }
};