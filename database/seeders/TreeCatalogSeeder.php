<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tree;

class TreeCatalogSeeder extends Seeder
{
    public function run(): void
    {
        $trees = [
            // [nama, harga koin, serapan kg CO2/tahun (WAJIB dari sumber yang bisa dirujuk), gambar]
            ['Mangrove', 50, 12.5, '/assets/trees/mangrove.png'],
            ['Trembesi', 100, 28.5, '/assets/trees/trembesi.png'],
            // tambahkan jenis lain di sini
        ];

        // updateOrCreate per nama: aman dijalankan berulang, tidak membuat pohon ganda
        foreach ($trees as [$name, $price, $rate, $image]) {
            Tree::updateOrCreate(
                ['name' => $name],
                ['price_coins' => $price, 'carbon_absorption_rate' => $rate, 'image_path' => $image],
            );
        }
    }
}