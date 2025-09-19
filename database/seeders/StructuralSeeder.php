<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class StructuralSeeder extends Seeder
{
    public function run(): void
    {
        $structurals = [
            [
                'nidn' => '123',
                'name' => 'Edo Arribe, S.Kom., MMSI',
                'department' => 'Ketua Program Studi',
                'position' => 'Ketua Program Studi',
                'last_education' => 'S2 Sistem Informasi',
                'research_field' => 'Audit Sistem Informasi',
                'greeting_message' => 'Halo! Saya Edo Arribe, Ketua Program Studi Sistem Informasi dengan latar belakang pendidikan S2 Sistem Informasi. Saya memiliki keahlian khusus dalam bidang Audit Sistem Informasi dan berkomitmen untuk memimpin program studi ini menuju keunggulan akademik. Mari bersama-sama membangun masa depan teknologi informasi yang lebih baik!',
                'image' => 'EdoArribe.jpeg',
            ],
            [
                'nidn' => '234',
                'name' => 'Aryanto, SE.,MIT. Ak',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S2 Sistem Informasi',
                'research_field' => 'Sistem Komputer',
                'greeting_message' => 'Perkenalkan, saya Aryanto, dosen Program Studi Sistem Informasi dengan pendidikan S2 Sistem Informasi. Keahlian saya fokus pada bidang Sistem Komputer, dan saya siap membantu mahasiswa memahami kompleksitas dunia teknologi komputer dengan pendekatan yang praktis dan mudah dipahami.',
                'image' => 'Aryanto.png',
            ],
            [
                'nidn' => '345',
                'name' => 'Doni Winarso, M.Kom',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S2 Sistem Informasi',
                'research_field' => 'Artificial Intelligence',
                'greeting_message' => 'Salam! Saya Doni Winarso, dosen dengan latar belakang S2 Sistem Informasi yang berspesialisasi dalam Artificial Intelligence. Saya bersemangat untuk berbagi pengetahuan tentang AI dan teknologi masa depan kepada mahasiswa, serta membimbing mereka dalam mengeksplorasi inovasi teknologi terdepan.',
                'image' => 'DoniWinarso.png',
            ],
            [
                'nidn' => '456',
                'name' => 'Dr.H.M Rasyad Zein, MM',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S3 Sistem Informasi',
                'research_field' => 'Sistem Komputer',
                'greeting_message' => 'Assalamualaikum, saya Dr. H.M Rasyad Zein, dosen senior dengan gelar Doktor (S3) Sistem Informasi. Dengan pengalaman yang luas dalam bidang Sistem Komputer, saya berkomitmen untuk memberikan pendidikan berkualitas tinggi dan membimbing mahasiswa dalam penelitian yang mendalam di bidang teknologi informasi.',
                'image' => 'RasyadZein.png',
            ],
            [
                'nidn' => '567',
                'name' => 'Elsi Titasari Br Bangun, S.Kom., M.Cs',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S2 Sistem Informasi',
                'research_field' => 'Sistem Informasi',
                'greeting_message' => 'Halo mahasiswa! Saya Elsi Titasari Br Bangun, dosen dengan pendidikan S2 Sistem Informasi yang berfokus pada penelitian dan pengembangan Sistem Informasi. Saya siap membantu kalian memahami konsep-konsep fundamental sistem informasi dan aplikasinya dalam dunia nyata.',
                'image' => 'ElsiTitasariBrBangun.png',
            ],
            [
                'nidn' => '678',
                'name' => 'Risnal Diansyah, S.Kom. MTI',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S2 Sistem Informasi',
                'research_field' => 'Audit Sistem Informasi',
                'greeting_message' => 'Selamat datang! Saya Risnal Diansyah, dosen dengan keahlian khusus dalam Audit Sistem Informasi dan pendidikan S2 Sistem Informasi. Saya akan membantu mahasiswa memahami pentingnya keamanan dan audit dalam sistem informasi, serta praktik terbaik dalam pengelolaan sistem yang aman dan terpercaya.',
                'image' => 'RisnalDiansyah.png',
            ],
            [
                'nidn' => '789',
                'name' => 'Rizka Hafsari, S.T., M.Kom',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S1 Sistem Informasi',
                'research_field' => 'Artificial Intelligence',
                'greeting_message' => 'Halo! Saya Rizka Hafsari, dosen muda yang bersemangat dalam bidang Artificial Intelligence. Dengan latar belakang teknik dan sistem informasi, saya siap membantu mahasiswa menjelajahi dunia AI yang menarik dan penuh inovasi. Mari belajar bersama tentang teknologi masa depan!',
                'image' => 'Rizka Hafsari.png',
            ],
            [
                'nidn' => '890',
                'name' => 'Setiawan Ardi Wijaya, S.Kom.,M.Kom',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S1 Sistem Informasi',
                'research_field' => 'Sistem Komputer',
                'greeting_message' => 'Salam kenal! Saya Setiawan Ardi Wijaya, dosen dengan spesialisasi Sistem Komputer. Dengan pengalaman dalam pengembangan sistem dan teknologi komputer, saya berkomitmen untuk memberikan pembelajaran yang aplikatif dan relevan dengan kebutuhan industri teknologi saat ini.',
                'image' => 'SetiawanArdiWijaya.png',
            ],
            [
                'nidn' => '987',
                'name' => 'Syahril, S.Kom M.Kom',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S1 Sistem Informasi',
                'research_field' => 'Programming',
                'greeting_message' => 'Halo programmer masa depan! Saya Syahril, dosen yang berfokus pada bidang Programming. Saya akan membantu kalian menguasai berbagai bahasa pemrograman dan teknik coding yang efektif. Mari bersama-sama membangun aplikasi yang inovatif dan bermanfaat!',
                'image' => 'Syahril.png',
            ],
            [
                'nidn' => '876',
                'name' => 'Wide Mulyana, S.Kom., MMSI',
                'department' => 'Dosen',
                'position' => 'Dosen',
                'last_education' => 'S1 Sistem Informasi',
                'research_field' => 'IT Consultant',
                'greeting_message' => 'Selamat datang! Saya Wide Mulyana, dosen sekaligus praktisi IT Consultant. Dengan pengalaman di dunia industri, saya akan membagikan pengetahuan praktis tentang konsultasi IT dan implementasi sistem informasi di berbagai organisasi. Mari bersiap menghadapi tantangan dunia kerja!',
                'image' => 'WideMulyana.png',
            ],
        ];

        foreach ($structurals as $structural) {
            // Generate nama file unik untuk storage
            $extension = pathinfo($structural['image'], PATHINFO_EXTENSION);
            $newFileName = Str::random(40) . '.' . $extension;
            
            // Copy file dari folder dosen ke storage
            $sourcePath = public_path('assets/images/dosen/' . $structural['image']);
            $destinationPath = storage_path('app/public/struktural/' . $newFileName);
            
            // Pastikan direktori tujuan ada
            if (!File::exists(storage_path('app/public/struktural'))) {
                File::makeDirectory(storage_path('app/public/struktural'), 0755, true);
            }
            
            // Copy file
            File::copy($sourcePath, $destinationPath);
            
            // Insert data ke database
            DB::table('structurals')->insert([
                'nidn' => $structural['nidn'],
                'name' => $structural['name'],
                'department' => $structural['department'],
                'position' => $structural['position'],
                'last_education' => $structural['last_education'],
                'research_field' => $structural['research_field'],
                'greeting_message' => $structural['greeting_message'],
                'image' => 'struktural/' . $newFileName,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
} 