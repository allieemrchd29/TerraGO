<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Unit;
use App\Models\Question;

/**
 * Isi konten TerraGo: 5 section x 5 unit x 5 soal, urut dari dasar ke kompleks.
 *
 * PERINGATAN: soal tiap unit diganti dengan versi di file ini. Setelah admin mulai mengubah soal
 * lewat Panel Admin, jangan jalankan seeder ini lagi, karena perubahan admin akan tertimpa.
 *
 * Aman dijalankan berulang (tidak membuat unit ganda dan tidak menghapus progres user):
 *   php artisan db:seed --class=SustainabilityContentSeeder
 *
 * Unit dicocokkan lewat kolom "order". Soal milik unit yang sama diganti dengan versi di sini.
 * Format soal: [teks, [pilihan A, B, C, D], indeks jawaban benar (0 = A)]
 *
 * Section 1 (unit 1-5)   : Dasar Keberlanjutan & Iklim
 * Section 2 (unit 6-10)  : Serapan Karbon & Hutan
 * Section 3 (unit 11-15) : Lapisan Ozon & Energi
 * Section 4 (unit 16-20) : Gaya Hidup Berkelanjutan
 * Section 5 (unit 21-25) : Kebijakan Global & Pendidikan Keberlanjutan
 */
class SustainabilityContentSeeder extends Seeder
{
    private const CONTENT = [
        1 => [
            'Unit 1: Mengenal Keberlanjutan',
            'Memahami arti pembangunan berkelanjutan dan mengapa bumi perlu dijaga.',
            [
                ['Apa arti "keberlanjutan" (sustainability) secara sederhana?', ['Memakai sumber daya sebanyak-banyaknya selagi masih ada', 'Memenuhi kebutuhan sekarang tanpa mengorbankan kebutuhan generasi mendatang', 'Menghentikan semua kegiatan ekonomi', 'Menjaga lingkungan hanya di kota besar'], 1],
                ['Tiga pilar utama pembangunan berkelanjutan adalah…', ['Politik, hukum, dan militer', 'Industri, pertanian, dan perdagangan', 'Teknologi, hiburan, dan olahraga', 'Lingkungan, sosial, dan ekonomi'], 3],
                ['Manakah yang termasuk sumber daya alam terbarukan?', ['Sinar matahari', 'Batu bara', 'Minyak bumi', 'Gas alam'], 0],
                ['Mengapa kita perlu menjaga lingkungan demi generasi mendatang?', ['Agar harga barang selalu naik', 'Agar kota semakin padat', 'Agar mereka masih punya sumber daya dan lingkungan yang layak', 'Agar tidak perlu ada sekolah'], 2],
                ['Tindakan sederhana mana yang mendukung keberlanjutan di rumah?', ['Membiarkan lampu menyala seharian', 'Membakar sampah plastik', 'Membawa tas belanja sendiri', 'Membuang sampah ke sungai'], 2],
            ],
        ],
        2 => [
            'Unit 2: Efek Rumah Kaca',
            'Bagaimana atmosfer menghangatkan bumi dan kapan hal itu menjadi masalah.',
            [
                ['Apa yang dimaksud dengan efek rumah kaca?', ['Proses atmosfer menahan sebagian panas sehingga bumi tetap hangat', 'Kaca di rumah yang memantulkan cahaya', 'Hujan yang turun di dalam rumah kaca', 'Hilangnya lapisan ozon'], 0],
                ['Tanpa efek rumah kaca alami, suhu rata-rata permukaan bumi akan…', ['Jauh lebih panas', 'Tetap sama', 'Berubah setiap jam', 'Jauh lebih dingin dan sulit dihuni'], 3],
                ['Efek rumah kaca yang terjadi secara alami bersifat…', ['Selalu merugikan', 'Diperlukan agar bumi cukup hangat untuk kehidupan', 'Hanya terjadi di kutub', 'Hanya terjadi saat musim panas'], 1],
                ['Efek rumah kaca menjadi masalah ketika…', ['Matahari berhenti bersinar', 'Gas rumah kaca bertambah akibat aktivitas manusia sehingga panas yang tertahan berlebihan', 'Bumi berhenti berputar', 'Jumlah awan berkurang di malam hari'], 1],
                ['Gas rumah kaca terutama menahan…', ['Suara dari permukaan bumi', 'Gelombang laut', 'Sinar-X dari luar angkasa', 'Panas (radiasi inframerah) yang dipancarkan permukaan bumi'], 3],
            ],
        ],
        3 => [
            'Unit 3: Gas Rumah Kaca',
            'Mengenal gas-gas penyebab pemanasan dan dari mana asalnya.',
            [
                ['Gas rumah kaca yang paling banyak dilepaskan oleh aktivitas manusia adalah…', ['Karbon dioksida (CO₂)', 'Helium', 'Oksigen', 'Argon'], 0],
                ['Manakah yang termasuk gas rumah kaca?', ['Nitrogen (N₂)', 'Argon (Ar)', 'Metana (CH₄)', 'Helium (He)'], 2],
                ['Pembakaran batu bara, minyak bumi, dan gas alam terutama melepaskan…', ['Oksigen murni', 'Helium', 'Karbon dioksida', 'Neon'], 2],
                ['Metana (CH₄) banyak dihasilkan dari…', ['Peternakan, sawah, dan tumpukan sampah organik', 'Panel surya', 'Turbin angin', 'Sepeda'], 0],
                ['Mengapa metana mendapat perhatian meski jumlahnya lebih sedikit dari CO₂?', ['Metana tidak pernah menghangatkan atmosfer', 'Metana hanya ada di dasar laut', 'Metana menambah lapisan ozon', 'Dalam jangka pendek, metana memerangkap panas jauh lebih kuat daripada CO₂'], 3],
            ],
        ],
        4 => [
            'Unit 4: Jejak Karbon',
            'Memahami dan mengurangi jejak karbon dari kegiatan sehari-hari.',
            [
                ['Jejak karbon (carbon footprint) adalah…', ['Bekas telapak kaki di tanah', 'Total gas rumah kaca yang dihasilkan oleh suatu kegiatan, orang, atau produk', 'Jumlah pohon di suatu kota', 'Ukuran lapisan ozon'], 1],
                ['Jejak karbon umumnya dinyatakan dalam satuan…', ['Liter', 'kg atau ton CO₂e (setara CO₂)', 'Hertz', 'Lumen'], 1],
                ['Untuk jarak dekat, kegiatan mana yang jejak karbonnya paling kecil?', ['Naik mobil pribadi sendirian', 'Naik pesawat', 'Naik motor sendirian', 'Berjalan kaki atau bersepeda'], 3],
                ['Mengapa mematikan alat listrik yang tidak dipakai dapat mengurangi jejak karbon?', ['Listrik yang dihemat berarti bahan bakar di pembangkit yang dibakar juga berkurang', 'Karena listrik yang tidak dipakai berubah menjadi pohon', 'Karena alat elektronik menghasilkan oksigen', 'Tidak ada pengaruhnya sama sekali'], 0],
                ['Pernyataan mana yang paling tepat tentang jejak karbon?', ['Hanya pabrik yang punya jejak karbon', 'Jejak karbon tidak bisa diukur', 'Setiap orang punya jejak karbon dan bisa menguranginya lewat pilihan sehari-hari', 'Jejak karbon hanya muncul di musim dingin'], 2],
            ],
        ],
        5 => [
            'Unit 5: Pemanasan Global',
            'Dampak naiknya suhu bumi bagi alam dan manusia.',
            [
                ['Pemanasan global adalah…', ['Naiknya suhu ruangan saat siang hari', 'Musim panas di satu negara', 'Naiknya suhu rata-rata bumi dalam jangka panjang', 'Matahari yang makin dekat dengan bumi'], 2],
                ['Salah satu dampak pemanasan global adalah…', ['Mencairnya es di kutub dan gletser', 'Bertambahnya es di kutub dengan cepat', 'Turunnya permukaan laut', 'Berkurangnya gelombang panas'], 0],
                ['Mengapa naiknya permukaan laut berbahaya bagi negara kepulauan seperti Indonesia?', ['Pulau-pulau menjadi bertambah luas', 'Ikan berhenti berenang', 'Tidak ada bahayanya', 'Wilayah pesisir dan pulau-pulau kecil bisa tergenang'], 3],
                ['Perubahan iklim dapat membuat cuaca ekstrem seperti…', ['Hujan hanya turun di malam hari', 'Gelombang panas, banjir, dan kekeringan menjadi lebih sering atau lebih parah', 'Matahari terbit lebih lambat', 'Angin berhenti selamanya'], 1],
                ['Apa perbedaan cuaca dan iklim?', ['Keduanya sama persis', 'Cuaca adalah kondisi atmosfer jangka pendek, iklim adalah pola rata-rata jangka panjang', 'Cuaca berlangsung puluhan tahun, iklim hanya sehari', 'Iklim hanya membahas hujan'], 1],
            ],
        ],
        6 => [
            'Unit 6: Siklus Karbon',
            'Bagaimana karbon berpindah antara atmosfer, makhluk hidup, laut, dan tanah.',
            [
                ['Perpindahan karbon antara atmosfer, makhluk hidup, laut, dan tanah disebut…', ['Siklus batuan saja', 'Siklus bulan', 'Siklus listrik', 'Siklus karbon'], 3],
                ['Makhluk hidup mana yang mengambil CO₂ dari udara untuk membuat makanannya?', ['Tumbuhan hijau', 'Kucing', 'Burung', 'Ikan'], 0],
                ['Saat hewan dan tumbuhan bernapas (respirasi), mereka melepaskan…', ['Helium', 'Neon', 'CO₂', 'Logam'], 2],
                ['Karbon dalam bahan bakar fosil sebelumnya…', ['Tersimpan di dalam bulan', 'Tersimpan di dalam awan', 'Tersimpan di dalam bumi selama jutaan tahun, lalu dilepas saat dibakar', 'Berasal dari inti matahari'], 2],
                ['Mengapa pembakaran bahan bakar fosil mengganggu keseimbangan siklus karbon?', ['Karena melepas karbon yang tersimpan lama jauh lebih cepat daripada yang bisa diserap alam', 'Karena menambah jumlah pohon', 'Karena membuat karbon hilang dari bumi', 'Karena membuat laut mengering'], 0],
            ],
        ],
        7 => [
            'Unit 7: Fotosintesis & Pohon',
            'Cara tumbuhan mengubah CO₂ dan cahaya menjadi makanan dan oksigen.',
            [
                ['Fotosintesis membutuhkan…', ['Hanya tanah', 'Suara dan angin', 'Plastik dan logam', 'Cahaya matahari, air, dan karbon dioksida'], 3],
                ['Hasil fotosintesis adalah…', ['Karbon monoksida dan api', 'Glukosa (gula) dan oksigen', 'Air raksa', 'Metana dan hidrogen'], 1],
                ['Fotosintesis berlangsung di bagian sel tumbuhan yang disebut…', ['Dinding sel', 'Kloroplas', 'Vakuola', 'Membran inti'], 1],
                ['Karbon yang diserap pohon terutama disimpan dalam bentuk…', ['Gas di dalam batang kosong', 'Air di akar saja', 'Cahaya di daun', 'Biomassa (batang, cabang, daun, dan akar)'], 3],
                ['Mengapa menanam pohon membantu mengurangi CO₂ di atmosfer?', ['Pohon menyerap CO₂ dan menyimpan karbonnya saat tumbuh', 'Pohon mengubah CO₂ menjadi plastik', 'Pohon melepaskan CO₂ lebih banyak daripada yang diserap', 'Pohon memantulkan CO₂ ke luar angkasa'], 0],
            ],
        ],
        8 => [
            'Unit 8: Hutan & Deforestasi',
            'Mengapa hutan penting dan apa akibatnya jika hutan hilang.',
            [
                ['Deforestasi adalah…', ['Penanaman hutan baru', 'Pemindahan hutan ke kota', 'Hilangnya hutan karena ditebang atau dibuka untuk keperluan lain', 'Pertumbuhan hutan secara alami'], 2],
                ['Apa yang terjadi pada karbon di dalam pohon saat hutan dibakar?', ['Berubah menjadi air', 'Tersimpan lebih banyak', 'Dilepas ke atmosfer sebagai CO₂', 'Hilang tanpa bekas'], 2],
                ['Selain menyerap karbon, hutan juga berfungsi sebagai…', ['Rumah bagi keanekaragaman hayati dan penjaga tata air', 'Penghasil plastik', 'Pemanas bumi', 'Penghalang sinyal'], 0],
                ['Reboisasi adalah…', ['Penebangan hutan besar-besaran', 'Pembangunan jalan tol', 'Pembuatan kebun binatang', 'Penanaman kembali hutan yang gundul atau rusak'], 3],
                ['Mengapa hutan hujan tropis, seperti di Kalimantan dan Sumatra, penting bagi iklim dunia?', ['Karena letaknya dekat kutub', 'Menyimpan banyak karbon dan menjadi habitat banyak spesies', 'Karena tidak pernah turun hujan', 'Karena tidak ada tumbuhan di dalamnya'], 1],
            ],
        ],
        9 => [
            'Unit 9: Mangrove & Karbon Biru',
            'Peran ekosistem pesisir dalam menyimpan karbon.',
            [
                ['Mangrove tumbuh di…', ['Puncak gunung bersalju', 'Daerah pesisir yang terkena pasang surut air laut', 'Gurun pasir', 'Padang rumput kering'], 1],
                ['Karbon yang tersimpan di ekosistem pesisir dan laut, seperti mangrove, disebut…', ['Karbon hitam', 'Karbon merah', 'Karbon putih', 'Karbon biru (blue carbon)'], 3],
                ['Pada hutan mangrove, banyak karbon tersimpan di…', ['Tanah atau lumpur di bawah pohon', 'Hanya di daun', 'Hanya di udara', 'Di awan'], 0],
                ['Selain menyimpan karbon, mangrove juga berfungsi…', ['Menaikkan suhu air laut', 'Mengurangi jumlah ikan', 'Melindungi pantai dari abrasi dan menjadi tempat berkembang biak ikan', 'Menghasilkan listrik'], 2],
                ['Apa risiko jika hutan mangrove ditebang untuk dijadikan tambak?', ['Pantai menjadi lebih terlindungi', 'Karbon yang tersimpan bertambah', 'Karbon tersimpan bisa terlepas dan pantai lebih rentan abrasi', 'Ikan di laut otomatis bertambah banyak'], 2],
            ],
        ],
        10 => [
            'Unit 10: Menanam & Merawat Pohon',
            'Memilih, menanam, dan merawat pohon agar benar-benar tumbuh.',
            [
                ['Mengapa memilih jenis pohon yang sesuai dengan kondisi tanah dan iklim setempat itu penting?', ['Agar pohon lebih mungkin hidup dan tumbuh dengan baik', 'Agar pohon cepat mati', 'Supaya pohon tidak butuh air', 'Sebenarnya tidak penting'], 0],
                ['Apa yang paling menentukan keberhasilan penanaman pohon dalam jangka panjang?', ['Jumlah foto saat acara menanam', 'Warna pot bibit', 'Lamanya acara penanaman', 'Perawatan setelah ditanam, seperti penyiraman dan perlindungan bibit'], 3],
                ['Manakah yang sebaiknya dihindari saat menanam pohon?', ['Menanam jenis pohon lokal yang sesuai', 'Menanam satu jenis pohon asing di mana-mana tanpa memperhatikan ekosistem setempat', 'Menyiram bibit saat musim kering', 'Memberi jarak tanam yang cukup'], 1],
                ['Mengapa pohon yang baru ditanam perlu disiram secara teratur?', ['Supaya pohon berhenti tumbuh', 'Akarnya masih kecil sehingga mudah kekurangan air', 'Supaya daunnya cepat gugur', 'Supaya pohon bisa berpindah tempat'], 1],
                ['Jumlah karbon yang diserap sebuah pohon bergantung pada…', ['Warna bunganya saja', 'Nama latinnya', 'Hari saat pohon ditanam', 'Jenis, umur, ukuran, dan kondisi tumbuhnya'], 3],
            ],
        ],
        11 => [
            'Unit 11: Lapisan Ozon',
            'Fungsi lapisan ozon dan letaknya di atmosfer.',
            [
                ['Sebagian besar ozon pelindung bumi terletak di lapisan atmosfer bernama…', ['Stratosfer', 'Troposfer', 'Ionosfer', 'Eksosfer'], 0],
                ['Fungsi utama lapisan ozon bagi kehidupan adalah…', ['Menghasilkan hujan', 'Menahan semua cahaya matahari', 'Menyerap sebagian besar sinar ultraviolet berbahaya dari matahari', 'Menghangatkan laut'], 2],
                ['Paparan sinar UV yang berlebihan dapat meningkatkan risiko…', ['Tumbuhnya gigi baru', 'Bertambahnya tinggi badan', 'Kanker kulit dan katarak', 'Berubahnya warna mata'], 2],
                ['Ozon di dekat permukaan tanah (ozon troposfer) yang terbentuk dari polusi bersifat…', ['Polutan yang berbahaya bagi pernapasan', 'Selalu melindungi paru-paru', 'Sama bermanfaatnya dengan ozon di stratosfer', 'Tidak berpengaruh apa pun'], 0],
                ['Yang dimaksud "lubang ozon" adalah…', ['Lubang fisik di langit', 'Lubang di dalam tanah', 'Tempat ozon disimpan', 'Penipisan lapisan ozon yang sangat besar di atas wilayah tertentu, terutama Antartika'], 3],
            ],
        ],
        12 => [
            'Unit 12: Perusak Ozon & Montreal',
            'Zat yang merusak ozon dan perjanjian dunia untuk menghentikannya.',
            [
                ['Kelompok bahan kimia yang dikenal merusak lapisan ozon antara lain…', ['Oksigen', 'CFC (klorofluorokarbon)', 'Air', 'Nitrogen'], 1],
                ['CFC dulu banyak dipakai pada…', ['Panel surya', 'Pendingin (kulkas dan AC) serta semprotan aerosol', 'Turbin angin', 'Sepeda'], 1],
                ['Perjanjian internasional untuk menghapus bertahap zat perusak ozon adalah…', ['Perjanjian Versailles', 'Konvensi Jenewa', 'Piagam PBB', 'Protokol Montreal'], 3],
                ['Protokol Montreal disepakati pada tahun…', ['1947', '1987', '2015', '2030'], 1],
                ['Mengapa Protokol Montreal sering disebut contoh keberhasilan kerja sama lingkungan global?', ['Semua polusi udara hilang seketika', 'Tidak ada negara yang ikut serta', 'Zat perusak ozon dihapus bertahap dan lapisan ozon menunjukkan tanda pemulihan', 'Perjanjian itu melarang semua jenis energi'], 2],
            ],
        ],
        13 => [
            'Unit 13: Pendingin & Kigali',
            'AC dan kulkas: dari zat perusak ozon ke pendingin yang lebih ramah iklim.',
            [
                ['Banyak pendingin beralih dari CFC ke HFC. HFC tidak merusak ozon, tetapi…', ['Menambah lapisan ozon', 'Tidak berpengaruh pada iklim', 'Merupakan gas rumah kaca yang kuat sehingga ikut memanaskan bumi', 'Menyerap CO₂ dari udara'], 2],
                ['Amandemen Kigali (2016) pada Protokol Montreal bertujuan…', ['Mengurangi bertahap produksi dan konsumsi HFC', 'Melarang semua pendingin', 'Menghapus semua pohon', 'Mengurangi sinar matahari'], 0],
                ['Cara apa yang dapat mengurangi dampak AC terhadap iklim?', ['Membuka pintu dan jendela saat AC menyala', 'Menyalakan AC di suhu terendah sepanjang hari', 'Membuang AC lama ke sungai', 'Memilih AC hemat energi, merawatnya agar tidak bocor, dan mengatur suhu secukupnya'], 3],
                ['Mengapa kebocoran zat pendingin dari AC atau kulkas menjadi masalah?', ['Zat itu menambah oksigen', 'Zat yang lepas ke atmosfer dapat merusak ozon atau menjadi gas rumah kaca yang kuat, tergantung jenisnya', 'Zat itu menjernihkan udara', 'Zat itu langsung berubah menjadi air'], 1],
                ['Selain zat pendingin, mengapa efisiensi listrik AC penting bagi iklim?', ['Karena AC menghasilkan listrik sendiri', 'Listrik sering dibangkitkan dari bahan bakar fosil sehingga pemakaian listrik yang besar menambah emisi CO₂', 'Karena AC menyerap CO₂', 'Karena listrik tidak berkaitan dengan emisi'], 1],
            ],
        ],
        14 => [
            'Unit 14: Energi Fosil & Terbarukan',
            'Dari mana energi kita berasal dan pilihan yang lebih bersih.',
            [
                ['Manakah yang termasuk energi fosil?', ['Tenaga surya', 'Tenaga angin', 'Panas bumi', 'Batu bara'], 3],
                ['Mengapa energi fosil disebut tidak terbarukan?', ['Terbentuk selama jutaan tahun sehingga persediaannya tidak pulih secepat pemakaiannya', 'Karena warnanya hitam', 'Karena hanya ada di kota', 'Karena dibuat dari plastik'], 0],
                ['Manakah contoh energi terbarukan?', ['Gas alam', 'Minyak bumi', 'Tenaga angin', 'Batu bara'], 2],
                ['Indonesia berada di Cincin Api Pasifik. Sumber energi terbarukan apa yang berpotensi dimanfaatkan karena kondisi ini?', ['Batu bara', 'Gas alam cair', 'Panas bumi (geotermal)', 'Bensin'], 2],
                ['Mengapa beralih ke energi terbarukan membantu mengurangi emisi?', ['Karena pembangkitnya tidak membakar bahan bakar fosil, sehingga emisi saat menghasilkan listrik jauh lebih sedikit', 'Karena listriknya selalu gratis', 'Karena tidak memerlukan pembangkit sama sekali', 'Karena mengubah CO₂ menjadi oksigen'], 0],
            ],
        ],
        15 => [
            'Unit 15: Hemat Energi',
            'Efisiensi energi sebagai cara mengurangi emisi yang mudah dilakukan.',
            [
                ['Efisiensi energi berarti…', ['Memakai energi sebanyak mungkin', 'Menghentikan semua listrik', 'Menyimpan listrik di dalam botol', 'Mendapatkan manfaat yang sama dengan energi yang lebih sedikit'], 3],
                ['Di antara pilihan berikut, lampu mana yang umumnya paling hemat listrik?', ['Lampu pijar', 'Lampu LED', 'Lampu halogen', 'Lampu minyak tanah'], 1],
                ['Alat elektronik yang dalam keadaan standby (colokan tetap terpasang)…', ['Menghasilkan listrik', 'Tetap memakai sedikit listrik walau tidak dipakai', 'Mengisi baterai tanpa batas', 'Sama sekali tidak memakai listrik'], 1],
                ['Cara memanfaatkan cahaya alami di siang hari agar hemat listrik adalah…', ['Menutup semua jendela dan menyalakan semua lampu', 'Memasang lampu lebih banyak', 'Mengecat dinding dengan warna hitam', 'Membuka tirai atau jendela dan mematikan lampu yang tidak perlu'], 3],
                ['Label efisiensi energi pada peralatan elektronik membantu kita…', ['Memilih produk yang lebih hemat listrik', 'Mengetahui warna produk', 'Menebak harga produk', 'Menentukan umur penjualnya'], 0],
            ],
        ],
        16 => [
            'Unit 16: Prinsip 5R',
            'Mengelola sampah dengan prinsip 5R dan urutan prioritasnya.',
            [
                ['Dalam 5R zero waste, "Refuse" berarti…', ['Membuang semua barang', 'Membeli sebanyak mungkin', 'Menolak barang yang tidak dibutuhkan, misalnya sedotan plastik sekali pakai', 'Membakar sampah'], 2],
                ['Lima prinsip pada konsep 5R zero waste yang umum dipakai adalah…', ['Run, Rest, Read, Repeat, Relax', 'Rain, River, Rock, Road, Roof', 'Refuse, Reduce, Reuse, Recycle, Rot', 'Rent, Rush, Ride, Rate, Rank'], 2],
                ['Urutan prioritas pengelolaan sampah yang paling baik adalah…', ['Kurangi, gunakan kembali, lalu daur ulang', 'Daur ulang dulu, baru kurangi', 'Buang semuanya ke TPA', 'Bakar di halaman'], 0],
                ['"Rot" dalam 5R merujuk pada…', ['Mengubah sampah menjadi besi', 'Membakar plastik', 'Mengubur plastik', 'Mengomposkan sampah organik'], 3],
                ['Mengapa sampah organik yang menumpuk di TPA dapat memperburuk perubahan iklim?', ['Karena menyerap panas dari tanah', 'Penguraiannya tanpa oksigen menghasilkan gas metana', 'Karena menambah lapisan ozon', 'Karena membuat tanah menjadi dingin'], 1],
            ],
        ],
        17 => [
            'Unit 17: Ekonomi Sirkular',
            'Dari pola "ambil-pakai-buang" menjadi siklus yang menjaga sumber daya.',
            [
                ['Model ekonomi linear berjalan dengan pola…', ['Pakai ulang tanpa batas', 'Ambil bahan, buat, pakai, lalu buang', 'Tanam, panen, simpan', 'Pinjam, kembalikan, tukar'], 1],
                ['Prinsip utama ekonomi sirkular adalah…', ['Membuat produk cepat rusak', 'Memperbanyak sampah', 'Menghentikan semua produksi', 'Menjaga produk dan bahan tetap terpakai selama mungkin serta merancang agar limbah minim'], 3],
                ['Contoh penerapan ekonomi sirkular adalah…', ['Memperbaiki, menyewakan, atau mendaur ulang produk agar tidak cepat menjadi sampah', 'Membuang barang setiap ada model baru', 'Membeli barang sekali pakai', 'Membakar limbah industri'], 0],
                ['Mengapa memperbaiki barang lebih baik daripada langsung membuangnya dan membeli yang baru?', ['Karena barang baru selalu lebih buruk', 'Karena membuang barang itu dilarang', 'Mengurangi kebutuhan bahan baku dan energi untuk membuat barang baru', 'Karena barang rusak lebih bernilai'], 2],
                ['Produk yang dirancang mendukung ekonomi sirkular biasanya…', ['Direkat permanen sehingga tidak bisa dibuka', 'Dibuat dari campuran bahan yang tidak bisa dipisah', 'Mudah dibongkar, diperbaiki, dan didaur ulang', 'Dirancang untuk dipakai sekali'], 2],
            ],
        ],
        18 => [
            'Unit 18: Pangan & Food Waste',
            'Dampak makanan terbuang pada iklim dan cara menguranginya.',
            [
                ['Food waste (makanan terbuang) adalah…', ['Makanan yang masih layak dimakan tetapi akhirnya dibuang', 'Kulit buah yang memang tidak bisa dimakan', 'Makanan yang dimasak di dapur umum', 'Makanan yang dibeli dalam jumlah kecil'], 0],
                ['Mengapa membuang makanan ikut menambah emisi gas rumah kaca?', ['Karena makanan menyerap CO₂ di tempat sampah', 'Karena makanan yang dibuang menjadi pohon', 'Karena tidak ada kaitannya sama sekali', 'Energi dan sumber daya untuk memproduksinya terbuang percuma, dan sisanya di TPA menghasilkan metana'], 3],
                ['Cara yang paling efektif mengurangi food waste di rumah adalah…', ['Membeli makanan sebanyak-banyaknya', 'Merencanakan belanja, menyimpan makanan dengan benar, dan menghabiskan porsi', 'Membuang makanan yang sedikit kurang segar tanpa mengecek', 'Selalu memasak berlebihan'], 1],
                ['Sisa sayur dan buah dari dapur sebaiknya…', ['Dibakar bersama plastik', 'Dijadikan kompos', 'Dibuang ke sungai', 'Dimasukkan ke saluran air'], 1],
                ['Mengonsumsi pangan lokal dan musiman umumnya dapat…', ['Menambah emisi karena makanan lebih dekat', 'Membuat makanan tidak bergizi', 'Menghilangkan kebutuhan menanam pangan', 'Mengurangi emisi dari pengangkutan dan penyimpanan jarak jauh'], 3],
            ],
        ],
        19 => [
            'Unit 19: Transportasi Hijau',
            'Memilih cara bepergian yang lebih rendah emisi.',
            [
                ['Per penumpang, moda mana yang umumnya jejak karbonnya lebih kecil untuk perjalanan harian?', ['Angkutan umum massal seperti kereta atau bus yang terisi baik', 'Mobil pribadi yang hanya dipakai satu orang', 'Pesawat untuk jarak dekat', 'Taksi yang berkeliling tanpa penumpang'], 0],
                ['Mengapa berjalan kaki dan bersepeda baik bagi iklim dan kesehatan?', ['Karena menghasilkan listrik untuk kota', 'Karena membuat jalan menjadi lebih panas', 'Tidak menghasilkan emisi gas buang dan membuat tubuh aktif bergerak', 'Karena membutuhkan bahan bakar fosil'], 2],
                ['Kendaraan listrik tidak mengeluarkan gas buang di knalpotnya, tetapi dampak iklimnya tetap bergantung pada…', ['Warna cat kendaraannya', 'Merek ban yang dipasang', 'Sumber listrik yang dipakai untuk mengisi dayanya', 'Jumlah lampu di dalam kabin'], 2],
                ['Berbagi kendaraan (carpooling) membantu mengurangi emisi karena…', ['Jumlah kendaraan di jalan berkurang dan emisi per orang menjadi lebih kecil', 'Kendaraan jadi lebih berat sehingga lebih hemat', 'Mesin kendaraan berhenti bekerja', 'Jalanan menjadi lebih panjang'], 0],
                ['Mengapa kemacetan lalu lintas dapat menambah emisi?', ['Karena mesin mati saat macet', 'Karena macet membuat bahan bakar berubah menjadi air', 'Tidak ada kaitannya dengan emisi', 'Mesin menyala lama dengan kecepatan rendah sehingga lebih banyak bahan bakar terbakar untuk jarak yang sama'], 3],
            ],
        ],
        20 => [
            'Unit 20: Konsumsi Bertanggung Jawab',
            'Memilih, memakai, dan memperpanjang umur barang dengan bijak.',
            [
                ['SDG 12 berfokus pada…', ['Kehidupan di bawah air', 'Konsumsi dan produksi yang bertanggung jawab', 'Kota dan permukiman berkelanjutan', 'Tanpa kemiskinan'], 1],
                ['Fast fashion adalah…', ['Pakaian yang dibuat dari bahan daur ulang saja', 'Produksi pakaian yang cepat dan murah sehingga mendorong pembelian berlebihan dan banyak limbah', 'Pakaian yang hanya dijual di toko kecil', 'Pakaian yang tidak pernah dicuci'], 1],
                ['Sebelum membeli suatu barang, pertanyaan yang paling membantu adalah…', ['Apakah barang ini sedang diskon besar?', 'Apakah teman-teman juga membelinya?', 'Apakah kemasannya berwarna menarik?', 'Apakah saya benar-benar membutuhkannya?'], 3],
                ['Mengapa barang tahan lama yang dipakai berulang umumnya lebih hemat sumber daya?', ['Kita tidak perlu terus membuat dan membeli barang pengganti', 'Karena barang tahan lama tidak pernah dibuat dari bahan apa pun', 'Karena barang tahan lama otomatis gratis', 'Karena barang tahan lama menyerap karbon'], 0],
                ['Membeli barang bekas yang masih layak pakai membantu karena…', ['Membuat pabrik bekerja lebih banyak', 'Menambah jumlah sampah', 'Memperpanjang umur pakai barang sehingga mengurangi kebutuhan produksi barang baru', 'Membuat barang cepat rusak'], 2],
            ],
        ],
        21 => [
            'Unit 21: SDGs',
            'Tujuan Pembangunan Berkelanjutan sebagai peta jalan dunia hingga 2030.',
            [
                ['SDGs (Tujuan Pembangunan Berkelanjutan) terdiri dari berapa tujuan?', ['5', '8', '17', '30'], 2],
                ['SDGs ditargetkan tercapai pada tahun…', ['2015', '2030', '2050', '2100'], 1],
                ['SDG 13 berfokus pada…', ['Pendidikan berkualitas', 'Industri dan inovasi', 'Kehidupan di darat', 'Penanganan perubahan iklim'], 3],
                ['SDG yang berkaitan langsung dengan energi bersih dan terjangkau adalah nomor…', ['2', '7', '11', '16'], 1],
                ['Prinsip "tidak ada seorang pun yang tertinggal" (leave no one behind) dalam SDGs berarti…', ['Hanya negara maju yang boleh ikut serta', 'Pembangunan harus menjangkau semua orang, termasuk kelompok yang paling rentan', 'Hanya orang dewasa yang dihitung', 'Pembangunan boleh melewatkan daerah terpencil'], 1],
            ],
        ],
        22 => [
            'Unit 22: Perjanjian Paris & NDC',
            'Kesepakatan iklim dunia dan komitmen tiap negara.',
            [
                ['Perjanjian Paris tentang perubahan iklim disepakati pada tahun…', ['1987', '1997', '2015', '2030'], 2],
                ['Perjanjian Paris bertujuan menahan kenaikan suhu rata-rata global hingga…', ['Jauh di bawah 2°C dan berupaya 1,5°C di atas masa pra-industri', 'Di atas 5°C dari masa pra-industri', 'Tepat 10°C dari masa pra-industri', 'Tidak ada target suhu'], 0],
                ['Dalam Perjanjian Paris, rencana pengurangan emisi yang disampaikan tiap negara disebut…', ['ATM', 'GPS', 'NDC (Nationally Determined Contribution)', 'CPU'], 2],
                ['Mengapa NDC diperbarui secara berkala, sekitar setiap lima tahun?', ['Agar target emisi selalu dihapus', 'Agar negara boleh berhenti mengurangi emisi', 'Agar ambisi pengurangan emisi dapat ditingkatkan seiring waktu', 'Agar suhu bumi tidak perlu diukur'], 2],
                ['Mengapa batas 1,5°C dianggap lebih baik daripada 2°C?', ['Dampak seperti gelombang panas, naiknya muka laut, dan kerusakan ekosistem diperkirakan lebih ringan pada pemanasan yang lebih rendah', 'Karena 1,5°C berarti bumi lebih panas', 'Karena angka 1,5 lebih mudah diingat', 'Karena tidak ada bedanya dengan 2°C'], 0],
            ],
        ],
        23 => [
            'Unit 23: Pendidikan Keberlanjutan',
            'Peran pendidikan dalam membentuk generasi yang bertindak berkelanjutan.',
            [
                ['ESD (Education for Sustainable Development) bertujuan…', ['Menghafal nama gas rumah kaca saja', 'Menggantikan semua mata pelajaran', 'Menghilangkan kegiatan belajar di luar kelas', 'Membekali pengetahuan, keterampilan, nilai, dan sikap untuk bertindak secara berkelanjutan'], 3],
                ['Target 4.7 dalam SDG 4 (Pendidikan Berkualitas) menekankan agar semua pelajar memperoleh pengetahuan dan keterampilan untuk…', ['Menghafal nama negara', 'Mendukung pembangunan berkelanjutan', 'Menjadi atlet profesional', 'Menghindari ujian'], 1],
                ['Literasi iklim berarti…', ['Hanya mengetahui suhu hari ini', 'Memahami cara kerja iklim, pengaruh manusia terhadapnya, dan cara menanggapinya', 'Menghafal nama awan', 'Membaca prakiraan cuaca setiap pagi'], 1],
                ['Pembelajaran berbasis aksi, misalnya proyek penghijauan di sekolah, mendukung pendidikan keberlanjutan karena…', ['Menggantikan semua materi pelajaran', 'Membuat siswa tidak perlu belajar teori', 'Membuat sekolah tidak perlu merawat tanaman', 'Menghubungkan pengetahuan dengan tindakan nyata'], 3],
                ['Berpikir sistem (systems thinking) dalam pendidikan keberlanjutan berarti…', ['Melihat bagaimana lingkungan, ekonomi, dan sosial saling terhubung', 'Memikirkan satu masalah tanpa melihat penyebabnya', 'Hanya memakai komputer untuk belajar', 'Menghindari kerja sama dengan orang lain'], 0],
            ],
        ],
        24 => [
            'Unit 24: Net Zero & Offset',
            'Netralitas karbon, kompensasi, dan batas-batasnya.',
            [
                ['Target "net zero" emisi berarti…', ['Tidak ada kegiatan manusia sama sekali', 'Emisi menjadi dua kali lipat', 'Emisi gas rumah kaca yang dilepas seimbang dengan yang diserap atau dihilangkan dari atmosfer', 'Semua pohon ditebang'], 2],
                ['Prioritas yang paling tepat dalam menuju net zero adalah…', ['Hanya membeli offset tanpa mengurangi emisi', 'Menambah emisi lalu menanam pohon', 'Mengurangi emisi lebih dulu, lalu mengimbangi sisa yang sulit dihindari', 'Tidak memedulikan emisi'], 2],
                ['Carbon offset (kompensasi karbon) adalah…', ['Upaya mengimbangi emisi dengan mendanai pengurangan atau penyerapan karbon di tempat lain', 'Pajak untuk menghapus gas rumah kaca', 'Alat pengukur suhu', 'Jenis bahan bakar'], 0],
                ['Apa risiko mengandalkan penanaman pohon sebagai satu-satunya cara offset?', ['Pohon tidak pernah menyerap karbon', 'Pohon langsung dewasa saat ditanam', 'Pohon tidak bisa mati', 'Pohon butuh waktu bertahun-tahun untuk tumbuh dan bisa mati atau terbakar sehingga karbonnya terlepas lagi'], 3],
                ['Apa beda pengurangan emisi dengan penyerapan karbon (carbon removal)?', ['Keduanya sama persis', 'Pengurangan emisi mencegah gas dilepas, sedangkan penyerapan menarik karbon yang sudah ada di atmosfer', 'Pengurangan emisi menambah gas, penyerapan mengurangi laut', 'Penyerapan karbon hanya terjadi di pabrik'], 1],
            ],
        ],
        25 => [
            'Unit 25: Greenwashing & Berpikir Kritis',
            'Menilai klaim hijau dengan data, serta pentingnya aksi kolektif.',
            [
                ['Greenwashing adalah…', ['Mencuci kendaraan dengan air hujan', 'Klaim ramah lingkungan yang menyesatkan atau dilebih-lebihkan tanpa bukti memadai', 'Menanam rumput hijau di halaman', 'Mendaur ulang kertas'], 1],
                ['Tanda klaim hijau yang patut dicurigai adalah…', ['Data yang jelas beserta sumbernya', 'Sertifikasi dari lembaga independen', 'Laporan dampak yang dapat diperiksa', 'Kata-kata samar seperti "ramah alam" tanpa penjelasan atau bukti'], 3],
                ['Cara terbaik menilai klaim "ramah lingkungan" pada sebuah produk adalah…', ['Mencari data dan sertifikasi independen yang dapat diverifikasi', 'Percaya jika kemasannya berwarna hijau', 'Percaya jika iklannya banyak', 'Percaya jika harganya mahal'], 0],
                ['Mengapa sumber data dan angka penting saat membaca klaim lingkungan?', ['Agar tampilan teksnya lebih rapi', 'Agar klaim terdengar lebih panjang', 'Agar klaim dapat diperiksa kebenarannya dan tidak menyesatkan', 'Sebenarnya tidak penting'], 2],
                ['Mengapa perubahan besar tetap membutuhkan aksi kolektif selain pilihan individu?', ['Karena pilihan individu tidak pernah berpengaruh', 'Karena aksi kolektif hanya soal slogan', 'Karena banyak sumber emisi terkait kebijakan, industri, dan infrastruktur yang tidak bisa diubah satu orang saja', 'Karena tidak ada yang bisa diubah sama sekali'], 2],
            ],
        ],
    ];

    public function run(): void
    {
        foreach (self::CONTENT as $order => [$title, $description, $questions]) {
            $unit = Unit::updateOrCreate(
                ['order' => $order],
                ['title' => $title, 'description' => $description]
            );

            Question::where('unit_id', $unit->id)->delete();

            foreach ($questions as [$text, $options, $answer]) {
                Question::create([
                    'unit_id' => $unit->id,
                    'question_text' => $text,
                    'options' => json_encode($options, JSON_UNESCAPED_UNICODE),
                    'correct_answer' => $answer,
                ]);
            }
        }

        // pastikan section ada dan unit baru masuk ke section yang sesuai
        $this->call(SectionSeeder::class);
    }
}