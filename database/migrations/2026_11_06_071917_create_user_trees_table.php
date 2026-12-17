<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_trees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('tree_id')->constrained()->onDelete('cascade');
            $table->enum('status', ['growing', 'mature', 'wilted', 'dead'])->default('growing');
            $table->integer('watering_streak')->default(0);
            $table->timestamp('last_watered_at')->nullable();
            $table->timestamps();
        });
    }
};
