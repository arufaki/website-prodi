<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class NewsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Hapus semua file di folder news di storage
        $storagePath = storage_path('app/public/news');
        if (File::exists($storagePath)) {
            File::deleteDirectory($storagePath);
        }
        
        // Buat ulang folder news
        File::makeDirectory($storagePath, 0755, true);

        $newsData = [
            [
                'id' => 19,
                'title' => 'Selamat Hari Kartini',
                'slug' => 'selamat-hari-kartini',
                'content' => '<p>Kartini bukan hanya simbol perjuangan, tetapi juga simbol perubahan yang nyata.<br><br>Hari Kartini bukan sekadar peringatan sejarah, tapi momentum untuk mengingat semangat emansipasi, keberanian, dan perubahan yang terus hidup hingga kini.<br><br>Mari terus suarakan semangat Kartini dalam setiap langkah kita, khususnya di dunia pendidikan, teknologi, dan informasi!<br><br>Selamat Hari Kartini<br>21 April 2025<br><br>Dari kami, Keluarga Besar Program Studi Sistem Informasi – Universitas Muhammadiyah Riau ☺️</p>',
                'thumbnail' => 'Kartini.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:35:54',
                'updated_at' => '2025-05-11 02:39:14',
            ],
            [
                'id' => 20,
                'title' => 'PMB SI UMRI Gelombang 2',
                'slug' => 'pmb-si-umri-gelombang-2',
                'content' => '<p>Bersiap menaklukkan era digital? Saatnya kamu melangkah ke dunia teknologi bersama sistem informasi umri!<br><br>Periode Pendaftaran:<br>📆 1 Maret – 30 Juni 2025<br><br>Bangun karier masa depanmu dari sekarang.<br>Gabung bareng kami, dan jadilah tech-savvy generation yang menginspirasi perubahan!<br><br>Jangan lewatkan kesempatan ini! 🤗<br><br>Info lebih lanjut:<br><br>🌐 https://daftar.umri.ac.id/</p>',
                'thumbnail' => 'Gelombang2.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:42:57',
                'updated_at' => '2025-05-11 02:43:05',
            ],
            [
                'id' => 21,
                'title' => '✨Yudisium Fakultas Ilmu Komputer✨',
                'slug' => 'yudisium-fakultas-ilmu-komputer',
                'content' => '<p>halo sobat SI 🙌<br><br>sistem informasi, satu keluarga, satu tujuan💪🏼<br><br>Selamat kepada seluruh peserta Yudisium Fakultas Ilmu Komputer UMRI Tahun Akademik 2024/2025!<br><br>Perjalanan panjang penuh yang penuh akan perjuangan kini membuahkan hasil. Semoga ilmu yang telah diperoleh menjadi bekal untuk melangkah menuju masa depan yang gemilang.✨<br><br>Tetap semangat untuk terus berkarya dan menginspirasi!😊</p>',
                'thumbnail' => 'Yudisium.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:44:23',
                'updated_at' => '2025-05-11 02:46:10',
            ],
            [
                'id' => 22,
                'title' => '🎉 PROMO UTBK',
                'slug' => 'promo-utbk',
                'content' => '<p>Halo halo hai sobat SI 🙌<br><br>ada kabar gembira ni sob buat sobat, dengan menukarkan Kartu Ujian UTBK kamu dan dapatkan Voucher potongan UKT sebesar Rp 1.000.000 😱✨<br><br>📆 Periode promo: 28 Mei – 30 Juni 2025<br><br>Jangan lewatkan kesempatan emas ini untuk bergabung bersama keluarga besar Sistem Informasi Universitas Muhammadiyah Riau 💙<br><br>Ayo segera daftarkan dirimu dan manfaatkan promonya sekarang juga!</p>',
                'thumbnail' => 'Promo.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:46:04',
                'updated_at' => '2025-05-11 02:46:14',
            ],
            [
                'id' => 23,
                'title' => 'Selamat Hari Buruh!',
                'slug' => 'selamat-hari-buruh',
                'content' => '<p>1 Mei 2025<br><br>Semangat, dedikasi, dan kerja kerasmu adalah fondasi kemajuan bangsa.<br>Mari terus perjuangkan hak-hak buruh untuk masa depan yang lebih adil dan sejahtera.<br><br>Terima kasih untuk setiap peluh yang kau curahkan,<br>untuk Indonesia yang lebih baik.</p>',
                'thumbnail' => 'Buruh.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:46:48',
                'updated_at' => '2025-05-11 02:46:53',
            ],
            [
                'id' => 24,
                'title' => 'PENGUMUMAN PENGISIAN KRS',
                'slug' => 'pengumuman-pengisian-krs',
                'content' => '<p>Halo, Sobat Sistem Informasi UMRI! 👋✨<br><br>Jangan lupa untuk mengisi Kartu Rencana Studi (KRS) sesuai jadwal, ya! 📝<br><br>🗓 Periode Pengisian: 2 - 12 Maret 2025<br><br>🌐 Pengisian KRS dapat dilakukan melalui: https://siam.umri.ac.id/<br><br>Pastikan kalian mengisi KRS tepat waktu agar tidak ada kendala dalam perkuliahan! 🚀🔥<br><br>Tag teman-temanmu agar tidak ketinggalan informasi penting ini!</p>',
                'thumbnail' => 'Pengumuman.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:46:48',
                'updated_at' => '2025-05-11 02:46:53',
            ],
            [
                'id' => 25,
                'title' => 'RADIUS (Ramadhan Asik di UMRI Bersama Sistem Informasi)',
                'slug' => 'radius-ramadhan-asik-di-umri-bersama-sistem-informasi',
                'content' => '<p>Halo, Sobat SI! 🙌<br><br>Ramadhan tahun ini telah penuh dengan momen berharga nih bersama keluarga besar Sistem Informasi UMRI!<br><br>Berbagai kegiatan seru dan inspiratif telah kita jalani dalam RADIUS (Ramadhan Asik di UMRI Bersama Sistem Informasi)! Mulai dari kegiatan:Galang Dana Pelatihan Coding &amp; Design Safari ramadhan, hingga Puncak RADIUS &amp; Buka Bersama, semuanya menjadi momen berharga untuk berbagi, belajar, dan mempererat ukhuwah kita semua.<br><br>Semoga kegiatan ini menjadi inspirasi bagi kita semua untuk terus menebar manfaat, mempererat tali silaturahmi, dan meningkatkan rasa kepedulian terhadap sesama kita ya.<br><br>Tetap semangat dan terus tebarkan kebaikan! 💪✨<br><br>See u di kegiatan RADIUS tahun depan!</p>',
                'thumbnail' => 'Radius.png',
                'author_id' => 0,
                'status' => 'published',
                'published_at' => null,
                'created_at' => '2025-05-11 02:46:48',
                'updated_at' => '2025-05-11 02:46:53',
            ],
        ];

        foreach ($newsData as &$news) {
            $extension = pathinfo($news['thumbnail'], PATHINFO_EXTENSION);
            $newFileName = Str::random(40) . '.' . $extension;
            $sourcePath = public_path('assets/images/berita/' . $news['thumbnail']);
            $destinationDir = storage_path('app/public/news/');
            $destinationPath = $destinationDir . $newFileName;

            // Pastikan direktori tujuan ada
            if (!File::exists($destinationDir)) {
                File::makeDirectory($destinationDir, 0755, true);
            }

            // Copy file
            if (file_exists($sourcePath)) {
                File::copy($sourcePath, $destinationPath);
                $news['thumbnail'] = 'news/' . $newFileName;
            } else {
                // Jika file tidak ada, isi thumbnail dengan null/placeholder
                $news['thumbnail'] = null;
            }
        }
        unset($news);

        DB::table('news')->insert($newsData);
    }
} 