<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Unit;
use App\Models\Question;
use App\Models\Tree;
use Illuminate\Support\Facades\Schema;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();
        Question::truncate();
        Unit::truncate();
        Tree::truncate();
        Schema::enableForeignKeyConstraints();

        // 1. Seed Pohon
        Tree::create(['name' => 'Bibit Mangrove', 'price_coins' => 50, 'carbon_absorption_rate' => 12.50]);
        Tree::create(['name' => 'Bibit Trembesi', 'price_coins' => 100, 'carbon_absorption_rate' => 28.50]);

        // 2. Data 16 Unit Kuis
        $unitsData = [];
        for ($i = 1; $i <= 16; $i++) {
            $secTitle = $i <= 6 ? 'Dasar Emisi Karbon' : ($i <= 11 ? 'Serapan Karbon & Hutan' : 'Gaya Hidup Berkelanjutan');
            $unitsData[] = [
                'title' => "Unit $i: $secTitle",
                'description' => "Mempelajari topik penting $secTitle bagian ke-$i.",
                'order' => $i,
                'questions' => [
                    [
                        'question_text' => "Soal Studi Kasus untuk Unit $i: Apa langkah terbaik menjaga kelestarian lingkungan?",
                        'options' => json_encode(['Mengurangi emisi karbon', 'Meningkatkan limbah', 'Menebang pohon', 'Membuang plastik']),
                        'correct_answer' => 'Mengurangi emisi karbon'
                    ]
                ]
            ];
        }

        foreach ($unitsData as $uData) {
            $questions = $uData['questions'];
            unset($uData['questions']);

            $unit = Unit::create($uData);

            foreach ($questions as $qData) {
                $qData['unit_id'] = $unit->id;
                Question::create($qData);
            }
        }
    }
}