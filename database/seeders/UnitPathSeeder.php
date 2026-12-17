<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Unit;

class UnitPathSeeder extends Seeder
{
    public function run(): void
    {
        $titles = [
            // Section 1: Dasar Emisi Karbon & Industri
            1 => 'Unit 1: Dasar Emisi Karbon',
            2 => 'Unit 2: Jejak Karbon',
            3 => 'Unit 3: Emisi Pabrik dan Industri',
            4 => 'Unit 4: Efek Rumah Kaca',
            5 => 'Unit 5: Dampak Pemanasan Global',

            // Section 2: Serapan Karbon & Hutan Virtual
            6 => 'Unit 6: Peran Pohon Menyerap Karbon',
            7 => 'Unit 7: Mangrove',
            8 => 'Unit 8: Trembesi',
            9 => 'Unit 9: Memilih Jenis Pohon',
            10 => 'Unit 10: Merawat Kebun Virtual',

            // Section 3: Gaya Hidup Berkelanjutan
            11 => 'Unit 11: Prinsip 5R',
            12 => 'Unit 12: Transportasi Hijau',
            13 => 'Unit 13: Hemat Energi di Rumah',
            14 => 'Unit 14: Mengurangi Food Waste',
            15 => 'Unit 15: Gaya Hidup Berkelanjutan',
        ];

        // updateOrCreate per nomor urut: aman dijalankan berulang, tidak membuat unit ganda
        foreach ($titles as $order => $title) {
            Unit::updateOrCreate(['order' => $order], ['title' => $title]);
        }
    }
}