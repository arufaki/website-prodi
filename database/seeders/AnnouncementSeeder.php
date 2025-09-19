<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AnnouncementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $announcements = [
            [
                'title' => 'KABAR GEMBIRA UNTUK MAHASISWA FASILKOM',
                'slug' => 'kabar-gembira-untuk-mahasiswa-fasilkom',
                'content' => '<p>Kami dari [HIMASI / HIMATIF] menyampaikan bahwa<br>📌 Dewan Perwakilan Mahasiswa (DPM) Fakultas Ilmu Komputer<br>resmi kembali aktif untuk periode 2024–2025!<br><br>Hal ini berdasarkan:<br>📝 SK Dekan Fasilkom Universitas Muhammadiyah Riau<br>📄 Nomor: 009a/KEP/II.3.AU/D/5/2025<br><br>DPM akan kembali hadir sebagai lembaga legislatif mahasiswa, yang siap menampung dan menyuarakan aspirasi seluruh mahasiswa Fasilkom — baik dari SI maupun TI.<br><br>Mari kita dukung bersama keberjalanan DPM sebagai representasi kita bersama 💪</p>',
                'priority' => 'low',
                'start_date' => '2025-05-18',
                'finish_date' => '2025-05-19',
                'created_at' => '2025-05-18 08:41:18',
                'updated_at' => '2025-05-18 08:41:18',
            ],
            [
                'title' => 'PENGUMUMAN UJIAN AKHIR SEMESTER GENAP',
                'slug' => 'pengumuman-ujian-akhir-semester-genap',
                'content' => '<p>Ujian Akhir Semester Genap akan dilaksanakan pada tanggal 10-15 Juni 2025. Mohon seluruh mahasiswa mempersiapkan diri dan memperhatikan jadwal yang telah dibagikan.</p>',
                'priority' => 'high',
                'start_date' => '2025-06-10',
                'finish_date' => '2025-06-15',
                'created_at' => '2025-05-20 09:00:00',
                'updated_at' => '2025-05-20 09:00:00',
            ],
            [
                'title' => 'PENDAFTARAN WISUDA GELOMBANG II',
                'slug' => 'pendaftaran-wisuda-gelombang-ii',
                'content' => '<p>Pendaftaran wisuda gelombang II dibuka mulai 1 Juli 2025 sampai 31 Juli 2025. Silakan lengkapi persyaratan administrasi di portal akademik.</p>',
                'priority' => 'medium',
                'start_date' => '2025-07-01',
                'finish_date' => '2025-07-31',
                'created_at' => '2025-06-01 10:00:00',
                'updated_at' => '2025-06-01 10:00:00',
            ],
            [
                'title' => 'PEMBERITAHUAN LIBUR HARI RAYA IDUL ADHA',
                'slug' => 'pemberitahuan-libur-hari-raya-idul-adha',
                'content' => '<p>Sehubungan dengan Hari Raya Idul Adha, kegiatan perkuliahan diliburkan pada tanggal 17-18 Juni 2025. Selamat merayakan Idul Adha bagi yang merayakan.</p>',
                'priority' => 'low',
                'start_date' => '2025-06-17',
                'finish_date' => '2025-06-18',
                'created_at' => '2025-06-05 08:00:00',
                'updated_at' => '2025-06-05 08:00:00',
            ],
            [
                'title' => 'WORKSHOP PEMBUATAN CV DAN PERSIAPAN KERJA',
                'slug' => 'workshop-pembuatan-cv-dan-persiapan-kerja',
                'content' => '<p>Ikuti workshop pembuatan CV dan persiapan kerja pada tanggal 25 Juni 2025 di Aula Fasilkom. Terbuka untuk seluruh mahasiswa tanpa biaya pendaftaran.</p>',
                'priority' => 'medium',
                'start_date' => '2025-06-25',
                'finish_date' => '2025-06-25',
                'created_at' => '2025-06-10 11:00:00',
                'updated_at' => '2025-06-10 11:00:00',
            ],
        ];

        DB::table('announcements')->insert($announcements);
    }
}
