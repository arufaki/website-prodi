<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class BannerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Hapus semua file di folder banners di storage
        $storagePath = storage_path('app/public/banners');
        if (File::exists($storagePath)) {
            File::deleteDirectory($storagePath);
        }
        
        // Buat ulang folder banners
        File::makeDirectory($storagePath, 0755, true);


        $banners = [
            [
                'image' => 'radius.webp',
                'title' => 'adsa',
                'description' => 'adsa',
                'link' => '#',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'image' => 'banner.webp',
                'title' => 'dasdad',
                'description' => 'asdaw',
                'link' => '#',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($banners as $banner) {
            $extension = 'webp';
            $newFileName = Str::random(40) . '.' . $extension;

            $sourcePath = public_path('assets/images/banner/' . $banner['image']);
            $destinationPath = storage_path('app/public/banners/' . $newFileName);

            // Pastikan direktori tujuan ada
            if (!File::exists(storage_path('app/public/banners'))) {
                File::makeDirectory(storage_path('app/public/banners'), 0755, true);
            }

            // Copy file
            File::copy($sourcePath, $destinationPath);

            // Insert ke database
            DB::table('banners')->insert([
                'image' => 'banners/' . $newFileName,
                'title' => $banner['title'],
                'description' => $banner['description'],
                'link' => $banner['link'],
                'created_at' => $banner['created_at'],
                'updated_at' => $banner['updated_at'],
            ]);
        }
    }
}
