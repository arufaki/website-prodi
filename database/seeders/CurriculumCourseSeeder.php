<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CurriculumCourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            // Semester 1
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 1],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 2],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 3],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 4],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 5],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 6],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 7],
            ['curriculum_id' => 9, 'semester_id' => 1, 'course_id' => 8],
            
            // Semester 2
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 9],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 10],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 11],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 12],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 13],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 14],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 15],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 16],
            ['curriculum_id' => 9, 'semester_id' => 2, 'course_id' => 17],
            
            // Semester 3
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 18],
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 19],
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 20],
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 21],
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 22],
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 23],
            ['curriculum_id' => 9, 'semester_id' => 3, 'course_id' => 24],
            
            // Semester 4
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 25],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 26],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 27],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 28],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 29],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 30],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 31],
            ['curriculum_id' => 9, 'semester_id' => 4, 'course_id' => 32],
            
            // Semester 5
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 33],
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 34],
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 35],
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 36],
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 37],
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 38],
            ['curriculum_id' => 9, 'semester_id' => 5, 'course_id' => 39],
            
            // Semester 6
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 40],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 41],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 42],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 43],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 44],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 45],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 46],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 47],
            ['curriculum_id' => 9, 'semester_id' => 6, 'course_id' => 48],
            
            // Semester 7
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 49],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 50],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 51],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 52],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 53],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 54],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 55],
            ['curriculum_id' => 9, 'semester_id' => 7, 'course_id' => 56],
            
            // Semester 8
            ['curriculum_id' => 9, 'semester_id' => 8, 'course_id' => 57],
            ['curriculum_id' => 9, 'semester_id' => 8, 'course_id' => 58],
            ['curriculum_id' => 9, 'semester_id' => 8, 'course_id' => 59],
            ['curriculum_id' => 9, 'semester_id' => 8, 'course_id' => 60],
        ];

        foreach ($data as $item) {
            DB::table('curriculum_courses')->insert([
                'curriculum_id' => $item['curriculum_id'],
                'semester_id' => $item['semester_id'],
                'course_id' => $item['course_id'],
                'created_at' => '2025-05-26 12:07:52',
                'updated_at' => '2025-05-26 12:07:52'
            ]);
        }
    }
}
