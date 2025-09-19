<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\KritikSaran;

class KritikSaranSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        KritikSaran::create([
            'nama' => 'John Doe',
            'email' => 'john@example.com',
            'pesan' => 'Website program studi sudah cukup informatif dari segi konten, terutama dalam menyajikan informasi akademik seperti kurikulum, dosen, dan agenda kegiatan. Namun, dari sisi tampilan dan navigasi, masih terasa kurang modern dan kurang ramah pengguna. Beberapa elemen visual terlihat tidak konsisten, dan struktur menu masih membingungkan, khususnya bagi pengunjung baru yang ingin mencari informasi spesifik seperti pendaftaran atau program unggulan.

Dari sisi performa, website terkadang lambat diakses dan belum sepenuhnya responsif di perangkat mobile. Ini tentu menjadi kendala, apalagi banyak calon mahasiswa yang mengakses lewat smartphone. Selain itu, beberapa tautan penting seperti dokumen akademik atau kontak prodi tidak bekerja sebagaimana mestinya atau mengarah ke halaman kosong, yang bisa menurunkan kepercayaan pengguna terhadap profesionalisme web tersebut.

Sebagai saran, tim pengelola bisa mempertimbangkan untuk melakukan redesain tampilan dengan pendekatan UI/UX modern yang fokus pada kenyamanan pengguna. Selain itu, perlu dilakukan pengecekan berkala terhadap semua konten dan link agar selalu up to date. Menambahkan fitur live chat atau chatbot juga bisa jadi nilai tambah untuk mempermudah komunikasi langsung antara pengunjung dengan pihak prodi.',
        ]);
    }
}
