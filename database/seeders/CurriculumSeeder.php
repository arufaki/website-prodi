<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CurriculumSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            [
                'id' => 8,
                'nama' => 'Kurikulum 2026',
                'tahun' => 2026,
                'is_active' => 0,
                'created_at' => '2025-05-26 08:05:57',
                'updated_at' => '2025-05-26 19:04:37'
            ],
            [
                'id' => 9,
                'nama' => 'Kurikulum Merdeka',
                'tahun' => 2024,
                'is_active' => 1,
                'created_at' => '2025-05-26 18:59:34',
                'updated_at' => '2025-05-26 19:09:52'
            ]
        ];

        foreach ($data as $item) {
            DB::table('curriculums')->insert($item);
        }
    }
}
