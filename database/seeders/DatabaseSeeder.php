<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Menjalankan seeder untuk role dan user terlebih dahulu
        $this->call([
            RoleSeeder::class,
            UserSeeder::class,
            SemesterSeeder::class,
            CourseSeeder::class,
            CurriculumSeeder::class,
            CurriculumCourseSeeder::class,
            BlogCategorySeeder::class,
            BlogTagSeeder::class,
            BlogSeeder::class,
            TagPivotSeeder::class,
            NewsSeeder::class,
            AnnouncementSeeder::class,
            BannerSeeder::class,
            AgendaSeeder::class,
            OrmawaSeeder::class,
            StructuralSeeder::class,
            KritikSaranSeeder::class,
            QuestionPackageSeeder::class,
            PermissionSeeder::class,
            MahasiswaSeeder::class,
            VisiMisiSeeder::class,
            GraduateProfileSeeder::class,
        ]);
    }
} 