<?php

namespace Database\Seeders;

use App\Models\Mahasiswa;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MahasiswaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $mahasiswa = [
            [
                'nim' => '210402001',
                'nama' => 'Ahmad Rizki Pratama',
                'tahun_masuk' => 2021,
                'status' => 'lulus'
            ],
            [
                'nim' => '210402012',
                'nama' => 'Siti Nurhaliza',
                'tahun_masuk' => 2021,
                'status' => 'aktif'
            ],
            [
                'nim' => '220402023',
                'nama' => 'Budi Santoso',
                'tahun_masuk' => 2022,
                'status' => 'aktif'
            ],
            [
                'nim' => '220402034',
                'nama' => 'Dewi Sartika',
                'tahun_masuk' => 2022,
                'status' => 'do'
            ],
            [
                'nim' => '220402045',
                'nama' => 'Fajar Nugroho',
                'tahun_masuk' => 2022,
                'status' => 'aktif'
            ],
            [
                'nim' => '230402056',
                'nama' => 'Indira Kusuma',
                'tahun_masuk' => 2023,
                'status' => 'aktif'
            ],
            [
                'nim' => '230402067',
                'nama' => 'Muhammad Fauzi',
                'tahun_masuk' => 2023,
                'status' => 'dikeluarkan'
            ],
            [
                'nim' => '230402078',
                'nama' => 'Lestari Wulandari',
                'tahun_masuk' => 2023,
                'status' => 'aktif'
            ],
            [
                'nim' => '240402089',
                'nama' => 'Eko Prasetyo',
                'tahun_masuk' => 2024,
                'status' => 'aktif'
            ],
            [
                'nim' => '240402090',
                'nama' => 'Rina Maharani',
                'tahun_masuk' => 2024,
                'status' => 'aktif'
            ],
            [
                'nim' => '210402031',
                'nama' => 'Putri Sari Dewi',
                'tahun_masuk' => 2021,
                'status' => 'lulus'
            ],
            [
                'nim' => '210402042',
                'nama' => 'Hendra Gunawan',
                'tahun_masuk' => 2021,
                'status' => 'aktif'
            ],
            [
                'nim' => '220402053',
                'nama' => 'Maya Sartika',
                'tahun_masuk' => 2022,
                'status' => 'lulus'
            ],
            [
                'nim' => '220402064',
                'nama' => 'Rizky Pratama',
                'tahun_masuk' => 2022,
                'status' => 'aktif'
            ],
            [
                'nim' => '220402075',
                'nama' => 'Nurul Hidayah',
                'tahun_masuk' => 2022,
                'status' => 'do'
            ],
            [
                'nim' => '230402086',
                'nama' => 'Dimas Pratomo',
                'tahun_masuk' => 2023,
                'status' => 'aktif'
            ],
            [
                'nim' => '230402097',
                'nama' => 'Siska Amelia',
                'tahun_masuk' => 2023,
                'status' => 'dikeluarkan'
            ],
            [
                'nim' => '240402108',
                'nama' => 'Bayu Firmansyah',
                'tahun_masuk' => 2024,
                'status' => 'aktif'
            ],
            [
                'nim' => '240402119',
                'nama' => 'Dwi Anggraini',
                'tahun_masuk' => 2024,
                'status' => 'aktif'
            ],
            [
                'nim' => '240402120',
                'nama' => 'Arif Setiawan',
                'tahun_masuk' => 2024,
                'status' => 'aktif'
            ]
        ];

        foreach ($mahasiswa as $data) {
            Mahasiswa::create($data);
        }
    }
}
