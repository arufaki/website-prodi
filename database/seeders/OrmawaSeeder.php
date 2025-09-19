<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use App\Models\Ormawa;

class OrmawaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Hapus semua file di folder ormawa di storage
        $storagePath = storage_path('app/public/ormawa');
        if (File::exists($storagePath)) {
            File::deleteDirectory($storagePath);
        }
        
        // Buat ulang folder ormawa
        File::makeDirectory($storagePath, 0755, true);



        $data = [
            [
                'nama' => 'Himpunan Mahasiswa Sistem Informasi',
                'deskripsi' => "HIMASI (Himpunan Mahasiswa Sistem Informasi) adalah organisasi kemahasiswaan di bawah naungan Program Studi Sistem Informasi Universitas Muhammadiyah Riau (UMRI) yang berperan sebagai wadah pengembangan potensi, minat, dan bakat mahasiswa di bidang teknologi informasi.\r\n\r\nSebagai jembatan antara mahasiswa, dosen, dan pihak kampus, HIMASI hadir untuk menciptakan lingkungan akademik yang aktif, kreatif, dan kolaboratif. Kegiatan HIMASI meliputi pelatihan teknologi, seminar, pengabdian masyarakat, kompetisi IT, serta pengembangan soft skill dan kepemimpinan mahasiswa.\r\n\r\nDengan semangat \"Bersama Berkembang, Bersama Berkontribusi\", HIMASI UMRI berkomitmen menjadi motor penggerak inovasi dan profesionalisme mahasiswa Sistem Informasi menuju generasi unggul di era digital.",
                'logo' => 'himasi.jpg',
                'est' => '2018',
                'visi' => "Menjadi organisasi kemahasiswaan yang aktif, inovatif, dan profesional di bidang Sistem Informasi.\r\n\r\nMembangun komunitas mahasiswa Sistem Informasi yang unggul dalam akademik, teknologi, dan etika.\r\n\r\nMenjadi pelopor dalam pengembangan kreativitas dan keilmuan berbasis teknologi informasi di lingkungan kampus.\r\n\r\nMewujudkan HIMASI sebagai organisasi yang adaptif terhadap perkembangan teknologi digital.\r\n\r\nMenjadikan HIMASI sebagai wadah pembentukan karakter dan kepemimpinan mahasiswa Sistem Informasi.",
                'misi' => "HIMASI UMRI memiliki misi untuk menjadi wadah pengembangan potensi mahasiswa Sistem Informasi melalui kegiatan yang edukatif, kreatif, dan inovatif di bidang teknologi informasi. HIMASI berkomitmen untuk menyelenggarakan pelatihan, seminar, dan workshop yang relevan dengan perkembangan dunia digital, serta mendorong partisipasi aktif mahasiswa dalam berbagai kompetisi dan kegiatan sosial yang bermanfaat. Selain itu, HIMASI juga berperan dalam membangun semangat kolaborasi, solidaritas, dan profesionalisme antar anggotanya. Dengan menjalin kerja sama bersama pihak internal maupun eksternal kampus, HIMASI ingin menciptakan lingkungan organisasi yang suportif, adaptif, dan berlandaskan nilai-nilai Islami sebagai dasar pembentukan karakter dan kepemimpinan mahasiswa.",
            ],
            [
                'nama' => 'NodeLab',
                'deskripsi' => "NodeLab adalah organisasi mahasiswa yang berfokus pada dunia pemrograman, teknologi, dan pengembangan perangkat lunak. Didirikan sebagai ruang belajar dan berkarya bagi mahasiswa yang tertarik di bidang ngoding, NodeLab menjadi tempat tumbuhnya talenta digital yang kreatif, solutif, dan siap bersaing di era teknologi.\r\n\r\nLewat berbagai kegiatan seperti mentoring, bootcamp, project bareng, sampai diskusi santai seputar coding, NodeLab mendorong anggotanya untuk terus belajar, berkembang, dan membangun portofolio nyata. NodeLab percaya bahwa pemrograman bukan sekadar skill, tapi juga media untuk menciptakan solusi dan berdampak.\r\n\r\nDengan semangat kolaborasi dan semangat belajar bareng, NodeLab hadir sebagai komunitas yang solid, terbuka, dan siap jadi wadah bagi siapa pun yang ingin menjelajahi dunia teknologi lebih dalam.",
                'logo' => 'nodelab.jpeg',
                'est' => '2024',
                'visi' => "Menjadi organisasi mahasiswa terdepan dalam pengembangan skill pemrograman dan teknologi.\r\n\r\nMewujudkan komunitas belajar yang inklusif, aktif, dan kolaboratif di bidang coding.\r\n\r\nMendorong mahasiswa untuk menciptakan solusi digital yang bermanfaat melalui proyek nyata.\r\n\r\nMenjadi jembatan antara dunia perkuliahan dengan industri teknologi melalui kegiatan produktif.\r\n\r\nMenumbuhkan budaya belajar mandiri dan inovatif di kalangan mahasiswa melalui teknologi.",
                'misi' => "NodeLab memiliki misi untuk menciptakan ekosistem belajar yang menyenangkan dan produktif bagi mahasiswa yang tertarik di bidang pemrograman. Melalui berbagai kegiatan seperti mentoring, diskusi teknologi, pembuatan proyek bersama, serta pelatihan teknis, NodeLab berupaya membentuk generasi mahasiswa yang siap bersaing dan berkontribusi di dunia industri digital. NodeLab juga mendorong anggotanya untuk aktif berbagi ilmu, berkolaborasi, dan membangun portofolio nyata sebagai bekal masa depan. Dengan semangat komunitas dan budaya belajar yang terbuka, NodeLab ingin menjadi rumah bagi siapa pun yang ingin berkembang dan tumbuh bersama dalam dunia ngoding.",
            ],
            [
                'nama' => 'OPTIK',
                'deskripsi' => "OPTIK (Organisasi Praktisi Teknologi Informasi dan Komunikasi) adalah organisasi mahasiswa yang berfokus pada bidang hardware, jaringan komputer, dan infrastruktur teknologi informasi di lingkungan Sistem Informasi UMRI. OPTIK hadir sebagai wadah pengembangan keterampilan teknis mahasiswa, terutama dalam memahami dan mengelola perangkat keras serta sistem jaringan yang menjadi tulang punggung dunia digital saat ini.\r\n\r\nDengan semangat eksplorasi dan praktik langsung, OPTIK mendorong anggotanya untuk tidak hanya memahami teori, tetapi juga menguasai implementasi nyata melalui kegiatan seperti pelatihan, troubleshooting bareng, proyek instalasi jaringan, serta kegiatan pengabdian masyarakat berbasis teknologi. OPTIK percaya bahwa ketangguhan di bidang infrastruktur TI adalah fondasi penting dalam mendukung transformasi digital dan kesiapan mahasiswa menghadapi dunia kerja.",
                'logo' => 'optik.jpeg',
                'est' => '2021',
                'visi' => "Menjadi organisasi mahasiswa unggulan dalam bidang hardware, jaringan, dan infrastruktur teknologi informasi.\r\n\r\nMewujudkan komunitas yang solid, adaptif, dan solutif dalam menghadapi tantangan teknologi terkini.\r\n\r\nMengembangkan keterampilan teknis mahasiswa melalui pendekatan praktis dan berbasis proyek.\r\n\r\nMenjadi penggerak literasi teknologi perangkat keras dan jaringan di lingkungan kampus dan masyarakat.\r\n\r\nMembangun generasi praktisi TI yang profesional, tangguh, dan siap bersaing di dunia industri.",
                'misi' => "OPTIK memiliki misi untuk menyediakan ruang belajar dan pengembangan keterampilan di bidang perangkat keras, jaringan komputer, dan infrastruktur TI yang aplikatif. Organisasi ini berkomitmen untuk menyelenggarakan pelatihan teknis, simulasi jaringan, praktik langsung perakitan dan pemeliharaan perangkat, serta proyek kolaboratif yang memperkuat pemahaman anggota terhadap dunia kerja nyata. OPTIK juga berupaya menjembatani mahasiswa dengan dunia profesional melalui kegiatan magang, workshop bersama praktisi, dan sertifikasi. Selain itu, OPTIK terus mendorong semangat berbagi ilmu, kerja sama tim, dan problem solving dalam menyelesaikan tantangan teknis secara nyata. Dengan pendekatan yang praktis dan adaptif, OPTIK ingin melahirkan lulusan yang tidak hanya siap kerja, tetapi juga siap menghadirkan solusi teknologi di mana pun mereka berada.",
            ],
        ];

        foreach ($data as $ormawa) {
            // Generate nama file unik untuk storage
            $extension = pathinfo($ormawa['logo'], PATHINFO_EXTENSION);
            $newFileName = Str::random(40) . '.' . $extension;
            
            // Copy file dari folder public ke storage (path yang benar)
            $sourcePath = public_path('assets/images/others/ruang-mahasiswa/' . $ormawa['logo']);
            $destinationPath = storage_path('app/public/ormawa/' . $newFileName);
            
            // Pastikan direktori tujuan ada
            if (!File::exists(storage_path('app/public/ormawa'))) {
                File::makeDirectory(storage_path('app/public/ormawa'), 0755, true);
            }
            
            // Copy file
            if (file_exists($sourcePath)) {
                File::copy($sourcePath, $destinationPath);
                
                // Insert data ke database
                DB::table('ormawas')->insert([
                    'nama' => $ormawa['nama'],
                    'deskripsi' => $ormawa['deskripsi'],
                    'logo' => 'ormawa/' . $newFileName,
                    'est' => $ormawa['est'],
                    'visi' => $ormawa['visi'],
                    'misi' => $ormawa['misi'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            } else {
                // Jika file tidak ditemukan, tampilkan pesan error
                echo "File tidak ditemukan: " . $sourcePath . "\n";
            }
        }
    }
}
