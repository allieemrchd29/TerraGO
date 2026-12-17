<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trees', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Contoh: Pohon Mangrove
            $table->integer('price_coins'); // Harga beli dengan Terra Coins
            $table->float('carbon_absorption_rate'); // Nilai serapan karbon (kg CO2e)
            $table->string('image_path')->nullable();
            $table->timestamps();
        });
    }
};
