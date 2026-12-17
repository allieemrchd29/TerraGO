<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Unit;
use App\Models\Question;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class UnitSeeder extends Seeder
{
    public function run(): void
    {
        // Matikan pemicu Foreign Key secara universal (Aman untuk MySQL & SQLite)
        Schema::disableForeignKeyConstraints();
        Question::truncate();
        Unit::truncate();
        Schema::enableForeignKeyConstraints();

        $data = [
            // SECTION 1: DASAR EMISI KARBON & INDUSTRI (Unit 1 - 6)
            [
                'title' => 'Pengenalan Jejak Karbon',
                'description' => 'Memahami konsep dasar emisi karbon dan dampaknya terhadap perubahan iklim.',
                'order' => 1,
                'questions' => [
                    ['question_text' => 'Apa yang dimaksud dengan jejak karbon (carbon footprint)?', 'options' => json_encode(['Total emisi gas rumah kaca akibat aktivitas manusia', 'Kotoran karbon di udara', 'Bekas tapak kaki di daerah berdebu', 'Jumlah bahan bakar sisa']), 'correct_answer' => 'Total emisi gas rumah kaca akibat aktivitas manusia']
                ]
            ],
            [
                'title' => 'Emisi Sektor Industri & Pabrik',
                'description' => 'Menganalisis kontribusi cerobong asap dan limbah gas industri.',
                'order' => 2,
                'questions' => [
                    ['question_text' => 'Gas rumah kaca utama dari pembakaran batu bara industri adalah...', 'options' => json_encode(['Karbondioksida (CO2)', 'Oksigen (O2)', 'Helium (He)', 'Neon (Ne)']), 'correct_answer' => 'Karbondioksida (CO2)']
                ]
            ],
            [
                'title' => 'Dampak Efek Rumah Kaca',
                'description' => 'Studi kasus pemanasan global dan kenaikan suhu permukaan bumi.',
                'order' => 3,
                'questions' => [
                    ['question_text' => 'Efek utama dari akumulasi CO2 berlebihan di atmosfer adalah...', 'options' => json_encode(['Suhu bumi meningkat (Pemanasan Global)', 'Suhu bumi menjadi dingin', 'Kadar air laut berkurang', 'Angin kencang sepanjang hari']), 'correct_answer' => 'Suhu bumi meningkat (Pemanasan Global)']
                ]
            ],
            [
                'title' => 'Emisi Transportasi & Bahan Bakar Fosil',
                'description' => 'Menghitung emisi dari kendaraan bermotor dan penerbangan.',
                'order' => 4,
                'questions' => [
                    ['question_text' => 'Bahan bakar kendaraan yang menyumbang emisi karbon terbesar adalah...', 'options' => json_encode(['Bensin dan Solar', 'Listrik Tenaga Surya', 'Biodiesel Murni', 'Biogas']), 'correct_answer' => 'Bensin dan Solar']
                ]
            ],
            [
                'title' => 'Deforestasi & Alih Fungsi Lahan',
                'description' => 'Bagaimana penebangan hutan melipatgandakan konsentrasi karbon.',
                'order' => 5,
                'questions' => [
                    ['question_text' => 'Mengapa penebangan hutan menyebabkan emisi karbon meningkat?', 'options' => json_encode(['Pohon yang ditebang melepaskan karbon tersimpan', 'Tanah menjadi basah', 'Kayu menumpuk', 'Daun berkurang']), 'correct_answer' => 'Pohon yang ditebang melepaskan karbon tersimpan']
                ]
            ],
            [
                'title' => 'Audit Karbon Organisasi',
                'description' => 'Evaluasi studi kasus emisi karbon di lingkungan sekolah dan kampus.',
                'order' => 6,
                'questions' => [
                    ['question_text' => 'Langkah awal melakukan audit karbon di kampus adalah...', 'options' => json_encode(['Mendata konsumsi listrik dan bahan bakar', 'Membeli pohon baru', 'Mematikan lampu', 'Menjual sampah']), 'correct_answer' => 'Mendata konsumsi listrik dan bahan bakar']
                ]
            ],

            // SECTION 2: SERAPAN KARBON & PENANAMAN POHON (Unit 7 - 11)
            [
                'title' => 'Mekanisme Fotosintesis & Serapan',
                'description' => 'Memahami bagaimana tumbuhan mengonversi CO2 menjadi oksigen.',
                'order' => 7,
                'questions' => [
                    ['question_text' => 'Proses tumbuhan menyerap CO2 dan mengubahnya menjadi O2 disebut...', 'options' => json_encode(['Fotosintesis', 'Respirasi', 'Evaporasi', 'Kondensasi']), 'correct_answer' => 'Fotosintesis']
                ]
            ],
            [
                'title' => 'Potensi Pohon Mangrove di Pesisir',
                'description' => 'Analisis daya serap karbon biru (blue carbon) ekosistem laut.',
                'order' => 8,
                'questions' => [
                    ['question_text' => 'Ekosistem pesisir dengan daya serap karbon 3-5 kali hutan darat adalah...', 'options' => json_encode(['Hutan Mangrove', 'Padang Rumput', 'Taman Kota', 'Kebun Kelapa']), 'correct_answer' => 'Hutan Mangrove']
                ]
            ],
            [
                'title' => 'Karakteristik Pohon Trembesi',
                'description' => 'Studi kasus daya serap karbon raksasa pohon Trembesi.',
                'order' => 9,
                'questions' => [
                    ['question_text' => 'Pohon kanopi lebar yang dikenal sebagai penyerap CO2 tertinggi di darat adalah...', 'options' => json_encode(['Trembesi', 'Cemara', 'Palem', 'Kaktus']), 'correct_answer' => 'Trembesi']
                ]
            ],
            [
                'title' => 'Manajemen Kebun Virtual & Siram Harian',
                'description' => 'Memelihara kesehatan pohon untuk menjaga akumulasi serapan.',
                'order' => 10,
                'questions' => [
                    ['question_text' => 'Apa yang terjadi jika pohon di kebun virtual tidak disiram lebih dari 3 hari?', 'options' => json_encode(['Pohon akan layu (Wilted)', 'Pohon langsung mati', 'Pohon tumbuh cepat', 'Koin bertambah']), 'correct_answer' => 'Pohon akan layu (Wilted)']
                ]
            ],
            [
                'title' => 'Kalkulasi Serapan Karbon Akumulatif',
                'description' => 'Menghitung total kg CO2e yang diserap dari kebun milikmu.',
                'order' => 11,
                'questions' => [
                    ['question_text' => 'Satuan standar yang digunakan untuk mengukur serapan karbon adalah...', 'options' => json_encode(['kg CO2e / tahun', 'Liter / jam', 'Meter / detik', 'Watt / hari']), 'correct_answer' => 'kg CO2e / tahun']
                ]
            ],

            // SECTION 3: GAYA HIDUP BERKELANJUTAN & ECO-LIVING (Unit 12 - 16)
            [
                'title' => 'Prinsip 5R Pengelolaan Sampah',
                'description' => 'Refuse, Reduce, Reuse, Repurpose, Recycle dalam kehidupan sehari-hari.',
                'order' => 12,
                'questions' => [
                    ['question_text' => 'Urutan tindakan paling efektif dalam hirarki 5R adalah...', 'options' => json_encode(['Menolak (Refuse) plastik sekali pakai', 'Daur ulang (Recycle)', 'Membakar sampah', 'Membeli plastik baru']), 'correct_answer' => 'Menolak (Refuse) plastik sekali pakai']
                ]
            ],
            [
                'title' => 'Efisiensi Energi di Rumah & Kampus',
                'description' => 'Mengurangi emisi tersembunyi dari penggunaan listrik harian.',
                'order' => 13,
                'questions' => [
                    ['question_text' => 'Tindakan hemat energi paling cepat mengurangi jejak karbon pribadi adalah...', 'options' => json_encode(['Mematikan alat elektronik saat tidak digunakan', 'Meninggalkan AC menyala', 'Menggunakan lampu pijar tua', 'Menyala TV seharian']), 'correct_answer' => 'Mematikan alat elektronik saat tidak digunakan']
                ]
            ],
            [
                'title' => 'Mobilitas Hijau & Transportasi Aktif',
                'description' => 'Beralih ke jalan kaki, bersepeda, dan transportasi publik.',
                'order' => 14,
                'questions' => [
                    ['question_text' => 'Mode transportasi harian dengan emisi karbon nol (zero emission) adalah...', 'options' => json_encode(['Bersepeda dan Jalan Kaki', 'Sepeda Motor Bensin', 'Mobil SUV', 'Pesawat Terbang']), 'correct_answer' => 'Bersepeda dan Jalan Kaki']
                ]
            ],
            [
                'title' => 'Foodprint: Karbon dalam Piring Makan',
                'description' => 'Memahami dampak emisi dari rantai pasok makanan dan limbah pangan.',
                'order' => 15,
                'questions' => [
                    ['question_text' => 'Mengapa membuang sisa makanan menyumbang emisi gas rumah kaca?', 'options' => json_encode(['Makanan membusuk di TPA menghasilkan gas Metana', 'Makanan menjadi keras', 'Air berkurang', 'Tanah menjadi subur']), 'correct_answer' => 'Makanan membusuk di TPA menghasilkan gas Metana']
                ]
            ],
            [
                'title' => 'Daur Ulang Digital & Aksentuasi Y2K',
                'description' => 'Pemanfaatan teknologi media interaktif untuk aksi iklim.',
                'order' => 16,
                'questions' => [
                    ['question_text' => 'Bagaimana media edukasi digital berbasis gamifikasi membantu aksi lingkungan?', 'options' => json_encode(['Meningkatkan kesadaran melalui partisipasi interaktif', 'Membuat laptop panas', 'Mengurangi kuota', 'Menghapus data']), 'correct_answer' => 'Meningkatkan kesadaran melalui partisipasi interaktif']
                ]
            ],
        ];

        foreach ($data as $uData) {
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