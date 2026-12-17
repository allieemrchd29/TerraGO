<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Unit;
use App\Models\Question;
use App\Models\Tree;

class TerragoSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Tambah Unit Belajar
        $unit1 = Unit::create(['title' => 'Unit 1: Dasar Emisi Karbon', 'order' => 1]);
        $unit2 = Unit::create(['title' => 'Unit 2: Serapan Karbon & Pohon', 'order' => 2]);

        // 2. Tambah Soal Kuis untuk Unit 1
        Question::create([
            'unit_id' => $unit1->id,
            'question_text' => 'Gas rumah kaca mana yang paling dominan memicu pemanasan global?',
            'options' => json_encode(['Oksigen', 'Karbondioksida (CO2)', 'Nitrogen', 'Helium']),
            'correct_answer' => 1, // Pilihan ke-2 (index 1)
        ]);

        Question::create([
            'unit_id' => $unit1->id,
            'question_text' => 'Aktivitas mana yang paling banyak menyumbang emisi karbon harian?',
            'options' => json_encode(['Naik Sepeda', 'Penggunaan Kendaraan Bermotor', 'Menanam Pohon', 'Mematikan Lampu']),
            'correct_answer' => 1,
        ]);

        // 3. Tambah Katalog Pohon Virtual
        Tree::create([
            'name' => 'Mangrove',
            'price_coins' => 50,
            'carbon_absorption_rate' => 12.5, // 12.5 kg CO2/tahun
            'image_path' => '/assets/trees/mangrove.png',
        ]);

        Tree::create([
            'name' => 'Trembesi',
            'price_coins' => 100,
            'carbon_absorption_rate' => 28.5, // 28.5 kg CO2/tahun
            'image_path' => '/assets/trees/trembesi.png',
        ]);
    }
}