<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Course;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = [
            // Semester 1
            ['kode' => '0402101', 'nama' => 'BASIS DATA', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402102', 'nama' => 'PRAKTIKUM BASIS DATA', 'sks' => 1, 'is_required' => true],
            ['kode' => '0402103', 'nama' => 'KONSEP SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402104', 'nama' => 'PENGANTAR TEKNOLOGI INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402105', 'nama' => 'ALGORITMA DAN PEROGRAMAN', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402106', 'nama' => 'PRAKTIKUM ALGORITMA DAN PEMROGRAMAN', 'sks' => 1, 'is_required' => true],
            ['kode' => 'UMRI101', 'nama' => 'AL-ISLAM 1', 'sks' => 2, 'is_required' => true],
            ['kode' => 'UMRIZ05', 'nama' => 'BAHASA INGGRIS', 'sks' => 2, 'is_required' => true],
            // Semester 2
            ['kode' => '0402201', 'nama' => 'MANAJEMEN INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402202', 'nama' => 'PRAKTIKUM MANAJEMEN INFORMASI', 'sks' => 1, 'is_required' => true],
            ['kode' => '0402203', 'nama' => 'ANALISIS SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402204', 'nama' => 'PERANCANGAN SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402205', 'nama' => 'PEMROGRAMAN BERORIENTASI OBJEK', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402206', 'nama' => 'PRAKTIKUM PEMROGRAMAN BERORIENTASI OBJEK', 'sks' => 1, 'is_required' => true],
            ['kode' => '0402207', 'nama' => 'DASAR PEMROGRAMAN WEB', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402208', 'nama' => 'PRAKTIKUM DASAR PEMROGRAMAN WEB', 'sks' => 1, 'is_required' => true],
            ['kode' => 'UMRI202', 'nama' => 'AL-ISLAM 2', 'sks' => 2, 'is_required' => true],
            // Semester 3
            ['kode' => '0402301', 'nama' => 'INFRASTRUKTUR TI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402302', 'nama' => 'MANAJEMEN PROSES BISNIS', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402303', 'nama' => 'PERENCANAAN STRATEGIS SI/TI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402304', 'nama' => 'MANAJEMEN PROYEK SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402305', 'nama' => 'WEB DINAMIS', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402306', 'nama' => 'PRAKTIKUM WEB DINAMIS', 'sks' => 1, 'is_required' => true],
            ['kode' => 'UMRI303', 'nama' => 'AL-ISLAM 3', 'sks' => 2, 'is_required' => true],
            // Semester 4
            ['kode' => '0402401', 'nama' => 'ENTERPRISE ARCHITECTURE', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402402', 'nama' => 'MANAJEMEN LAYANAN TI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402403', 'nama' => 'INOVASI DAN KREATIF DIGITAL', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402404', 'nama' => 'TATA KELOLA TI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402405', 'nama' => 'PEMROGRAMAN WEB FRAMEWORK', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402406', 'nama' => 'PRAKTIKUM PEMROGRAMAN WEB FRAMEWORK', 'sks' => 1, 'is_required' => true],
            ['kode' => 'UMRI404', 'nama' => 'AL-ISLAM 4', 'sks' => 2, 'is_required' => true],
            ['kode' => 'UMRIY03', 'nama' => 'KEWARGANEGARAAN', 'sks' => 2, 'is_required' => true],
            // Semester 5
            ['kode' => '0402501', 'nama' => 'KECERDASAN BISNIS', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402502', 'nama' => 'KONTROL DAN AUDIT SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402503', 'nama' => 'STATISTIK TERAPAN', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402504', 'nama' => 'MANAJEMEN INVESTASI TI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402505', 'nama' => 'DESAIN USER INTERFACE', 'sks' => 3, 'is_required' => true],
            ['kode' => 'UMRIZ02', 'nama' => 'PANCASILA', 'sks' => 2, 'is_required' => true],
            ['kode' => 'UMRIZ04', 'nama' => 'KEWIRAUSAHAAN', 'sks' => 2, 'is_required' => true],
            // Semester 6
            ['kode' => '0402601', 'nama' => 'BISNIS ANALITIK', 'sks' => 3, 'is_required' => false],
            ['kode' => '0402602', 'nama' => 'MANAJEMEN DAN PENILAIAN TEKNOLOGI INFORMASI', 'sks' => 3, 'is_required' => false],
            ['kode' => '0402603', 'nama' => 'WEB PROJECT DEPLOYMENT', 'sks' => 3, 'is_required' => false],
            ['kode' => '0402605', 'nama' => 'BISNIS DIGITAL', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402606', 'nama' => 'KERJA PRAKTIK', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402607', 'nama' => 'METODE RISET SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402608', 'nama' => 'SISTEM CERDAS', 'sks' => 3, 'is_required' => true],
            ['kode' => 'UMRI605', 'nama' => 'KKN', 'sks' => 2, 'is_required' => true],
            ['kode' => 'UMRIY01', 'nama' => 'BAHASA INDONESIA', 'sks' => 2, 'is_required' => true],
            // Semester 7
            ['kode' => '0402701', 'nama' => 'PRA SKRIPSI', 'sks' => 2, 'is_required' => true],
            ['kode' => '0402702', 'nama' => 'VISUALISASI DATA', 'sks' => 3, 'is_required' => false],
            ['kode' => '0402703', 'nama' => 'MANAJEMEN RISIKO SISTEM INFORMASI', 'sks' => 3, 'is_required' => false],
            ['kode' => '0402704', 'nama' => 'PEMROGRAMAN PERANGKAT BERGERAK', 'sks' => 3, 'is_required' => false],
            ['kode' => '0402705', 'nama' => 'ETIKA PROFESI SISTEM INFORMASI', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402706', 'nama' => 'DATA MINING', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402707', 'nama' => 'RANTAI PASOK DAN HUBUNGAN PELANGGAN', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402708', 'nama' => 'KEAMANAN KOMPUTER', 'sks' => 2, 'is_required' => true],
            // Semester 8
            ['kode' => '0402801', 'nama' => 'SKRIPSI', 'sks' => 6, 'is_required' => true],
            ['kode' => '0402802', 'nama' => 'TEKNOLOGI TERBARU', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402803', 'nama' => 'MANAJEMEN KEBERLANGSUNGAN BISNIS', 'sks' => 3, 'is_required' => true],
            ['kode' => '0402804', 'nama' => 'KOMUNIKASI BISNIS DAN TEKNIS', 'sks' => 2, 'is_required' => true],
        ];

        foreach ($courses as $course) {
            Course::create($course);
        }
    }
}
