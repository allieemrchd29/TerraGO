<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('unit_id')->constrained()->onDelete('cascade');
            $table->text('question_text');
            $table->json('options'); // Menyimpan pilihan jawaban [A, B, C, D]
            $table->integer('correct_answer'); // Indeks jawaban benar (0, 1, 2, atau 3)
            $table->timestamps();
        });
    }
};
