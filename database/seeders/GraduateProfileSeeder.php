<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\GraduateProfile;

class GraduateProfileSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            // Profil Lulusan (kolom kiri pada gambar)
            ['type' => 'profil', 'content' => 'IT Consultant', 'order' => 1],
            ['type' => 'profil', 'content' => 'Software Application Developer', 'order' => 2],
            ['type' => 'profil', 'content' => 'Data Scientist', 'order' => 3],
            ['type' => 'profil', 'content' => 'Business Analyst', 'order' => 4],
            ['type' => 'profil', 'content' => 'Database Administrator', 'order' => 5],
            ['type' => 'profil', 'content' => 'IT Project Manager', 'order' => 6],
            ['type' => 'profil', 'content' => 'UI/UX Designer', 'order' => 7],
            ['type' => 'profil', 'content' => 'System Analyst', 'order' => 8],

            // Kompetensi Prodi (kolom tengah)
            ['type' => 'kompetensi_prodi', 'content' => 'Tenaga profesional sebagai penyedia jasa kepenasihatan berfokus kepada penyelarasan Teknologi Informasi dengan bisnis UMKM.', 'order' => 1],
            ['type' => 'kompetensi_prodi', 'content' => 'Tenaga profesional yang bertanggung jawab dalam menyusun, menentukan, merancang, memprogram, mendokumentasikan, menguji, memelihara aplikasi, kerangka kerja, atau komponen perangkat lunak lainnya dalam mendukung UMKM.', 'order' => 2],
            ['type' => 'kompetensi_prodi', 'content' => 'Tenaga profesional yang memanfaatkan keterampilan analisa statistik dan pemrograman untuk mengembangkan solusi berbasis data untuk menjawab tantangan bisnis UMKM.', 'order' => 3],

            // Kompetensi Universitas (kolom kanan)
            ['type' => 'kompetensi_universitas', 'content' => 'Memahami dan melaksanakan nilai-nilai Ajaran Islam yang sebenar-benarnya. Menguasai dan memahami ayat-ayat Al-Quran dan Al-Hadits berkaitan dengan bidang kajian yang difokuskan.', 'order' => 1],
            ['type' => 'kompetensi_universitas', 'content' => 'Mampu berkomunikasi lisan dan tulisan dalam Bahasa Indonesia dan Inggris dengan baik.', 'order' => 2],
            ['type' => 'kompetensi_universitas', 'content' => 'Mampu bekerja sama dalam tim lintas disiplin dan beradaptasi dengan perkembangan teknologi.', 'order' => 3],
            ['type' => 'kompetensi_universitas', 'content' => 'Memiliki etika profesional, jiwa kepemimpinan, dan semangat kewirausahaan dalam menghadapi tantangan global.', 'order' => 4],
        ];

        GraduateProfile::truncate();
        GraduateProfile::insert($data);
    }
}


