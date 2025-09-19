<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Agenda;
use Carbon\Carbon;

class AgendaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $agendas = [
            [
                'judul' => 'Pembukaan PKKMB 2024',
                'deskripsi' => 'Pembukaan Pengenalan Kehidupan Kampus Mahasiswa Baru (PKKMB) tahun 2024. Acara ini akan dihadiri oleh seluruh mahasiswa baru, dosen, dan pimpinan kampus.',
                'tanggal_mulai' => Carbon::now()->addDays(5)->setHour(8)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(5)->setHour(12)->setMinute(0),
                'lokasi' => 'Auditorium Kampus',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Workshop Kewirausahaan Mahasiswa',
                'deskripsi' => 'Workshop kewirausahaan untuk mahasiswa yang ingin memulai bisnis. Akan ada pembicara dari pengusaha sukses dan praktisi bisnis.',
                'tanggal_mulai' => Carbon::now()->addDays(10)->setHour(9)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(10)->setHour(16)->setMinute(0),
                'lokasi' => 'Ruang Seminar Gedung A',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Seminar Nasional Teknologi',
                'deskripsi' => 'Seminar nasional tentang perkembangan teknologi terkini. Menghadirkan pembicara dari industri teknologi dan akademisi.',
                'tanggal_mulai' => Carbon::now()->addDays(15)->setHour(8)->setMinute(30),
                'tanggal_selesai' => Carbon::now()->addDays(15)->setHour(17)->setMinute(0),
                'lokasi' => 'Convention Hall',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Pelatihan Kepemimpinan UKM',
                'deskripsi' => 'Pelatihan kepemimpinan untuk pengurus Unit Kegiatan Mahasiswa (UKM). Materi meliputi manajemen organisasi, public speaking, dan team building.',
                'tanggal_mulai' => Carbon::now()->addDays(20)->setHour(9)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(21)->setHour(16)->setMinute(0),
                'lokasi' => 'Training Center Kampus',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Festival Budaya Mahasiswa',
                'deskripsi' => 'Festival budaya yang menampilkan berbagai kesenian dan budaya dari mahasiswa. Akan ada pameran, pertunjukan, dan bazaar.',
                'tanggal_mulai' => Carbon::now()->addDays(25)->setHour(10)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(26)->setHour(22)->setMinute(0),
                'lokasi' => 'Lapangan Kampus',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Webinar Internasionalisasi Kampus',
                'deskripsi' => 'Webinar tentang program internasionalisasi kampus dan kesempatan pertukaran pelajar. Menghadirkan pembicara dari universitas partner.',
                'tanggal_mulai' => Carbon::now()->addDays(30)->setHour(13)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(30)->setHour(16)->setMinute(0),
                'lokasi' => 'Zoom Meeting',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Kompetisi Programming',
                'deskripsi' => 'Kompetisi programming tingkat universitas. Peserta akan mengerjakan berbagai soal algoritma dan pemrograman.',
                'tanggal_mulai' => Carbon::now()->addDays(35)->setHour(9)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(35)->setHour(17)->setMinute(0),
                'lokasi' => 'Lab Komputer Gedung B',
                'status' => 'akan_datang'
            ],
            [
                'judul' => 'Career Fair 2024',
                'deskripsi' => 'Pameran karir yang menghadirkan berbagai perusahaan dan startup. Kesempatan untuk networking dan mencari lowongan kerja.',
                'tanggal_mulai' => Carbon::now()->addDays(40)->setHour(9)->setMinute(0),
                'tanggal_selesai' => Carbon::now()->addDays(41)->setHour(17)->setMinute(0),
                'lokasi' => 'Gedung Serbaguna',
                'status' => 'akan_datang'
            ]
        ];

        foreach ($agendas as $agenda) {
            Agenda::create($agenda);
        }
    }
} 