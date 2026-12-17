<?php

namespace Database\Seeders;

use App\Models\Section;
use App\Models\Unit;
use Illuminate\Database\Seeder;

/**
 * Membuat 5 section awal dan memasukkan unit 1-25 ke section yang sesuai.
 *
 * Aman dijalankan berulang: hanya unit yang BELUM punya section yang dimasukkan, dan ikon hanya
 * diisi kalau masih kosong, jadi perubahan yang dibuat admin tidak tertimpa.
 *   php artisan db:seed --class=SectionSeeder
 */
class SectionSeeder extends Seeder
{
    // urutan => [judul, deskripsi, kunci tema, [unit dari, unit sampai]]
    private const SECTIONS = [
        1 => ['SECTION 1: DASAR KEBERLANJUTAN & IKLIM', 'Dari arti keberlanjutan, efek rumah kaca, dan gas rumah kaca, sampai jejak karbon dan pemanasan global.', 'smog', [1, 5]],
        2 => ['SECTION 2: SERAPAN KARBON & HUTAN', 'Bagaimana karbon bergerak di alam, peran pohon, hutan, dan mangrove, serta cara merawatnya.', 'forest', [6, 10]],
        3 => ['SECTION 3: LAPISAN OZON & ENERGI', 'Mengenal lapisan ozon, zat perusaknya, pendingin yang lebih ramah iklim, dan energi bersih.', 'sky', [11, 15]],
        4 => ['SECTION 4: GAYA HIDUP BERKELANJUTAN', 'Pilihan sehari-hari yang berdampak: sampah, ekonomi sirkular, pangan, transportasi, dan konsumsi.', 'town', [16, 20]],
        5 => ['SECTION 5: KEBIJAKAN GLOBAL & PENDIDIKAN KEBERLANJUTAN', 'Kesepakatan dunia, peran pendidikan, net zero, dan cara menilai klaim lingkungan secara kritis.', 'dusk', [21, 25]],
    ];

    // ikon bawaan unit 1-25 (urut sesuai nomor unit)
    private const ICONS = [
        'globe-showing-asia-australia', 'sun-behind-cloud', 'dashing-away', 'footprints', 'thermometer',
        'counterclockwise-arrows-button', 'seedling', 'deciduous-tree', 'water-wave', 'potted-plant',
        'shield', 'handshake', 'snowflake', 'high-voltage', 'light-bulb',
        'recycling-symbol', 'package', 'fork-and-knife-with-plate', 'bicycle', 'shopping-cart',
        'bullseye', 'world-map', 'graduation-cap', 'balance-scale', 'magnifying-glass-tilted-left',
    ];

    public function run(): void
    {
        foreach (self::SECTIONS as $order => [$title, $description, $theme, [$from, $to]]) {
            $section = Section::firstOrCreate(
                ['order' => $order],
                ['title' => $title, 'description' => $description, 'theme' => $theme]
            );

            Unit::whereNull('section_id')
                ->whereBetween('order', [$from, $to])
                ->update(['section_id' => $section->id]);
        }

        foreach (self::ICONS as $i => $icon) {
            Unit::where('order', $i + 1)->whereNull('icon')->update(['icon' => $icon]);
        }
    }
}