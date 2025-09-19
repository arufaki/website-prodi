<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Semester;

class SemesterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $semesters = [
            ['nama' => 'Semester 1', 'tipe' => 'Ganjil'],
            ['nama' => 'Semester 2', 'tipe' => 'Genap'],
            ['nama' => 'Semester 3', 'tipe' => 'Ganjil'],
            ['nama' => 'Semester 4', 'tipe' => 'Genap'],
            ['nama' => 'Semester 5', 'tipe' => 'Ganjil'],
            ['nama' => 'Semester 6', 'tipe' => 'Genap'],
            ['nama' => 'Semester 7', 'tipe' => 'Ganjil'],
            ['nama' => 'Semester 8', 'tipe' => 'Genap'],
        ];

        foreach ($semesters as $semester) {
            Semester::create($semester);
        }
    }
}
