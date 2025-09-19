<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // Banner
            'view banner', 'add banner', 'edit banner', 'delete banner',

            // Berita
            'view berita', 'add berita', 'edit berita', 'delete berita',

            // Blog
            'view blog', 'add blog', 'edit blog', 'delete blog',
            'add tag', 'edit tag', 'delete tag',
            'add category', 'edit category', 'delete category',

            // Forum
            'view thread', 'acc or reject thread',

            // Kurikulum
            'view kurikulum', 'add kurikulum', 'edit kurikulum', 'delete kurikulum',
            'add matkul', 'edit matkul', 'delete matkul', 'set matkul',
            'set prasyarat',
            
            // Kritik & Saran
            'view kritik saran', 'delete kritik saran',

            // Loker SI
            'view loker', 'add loker', 'edit loker', 'delete loker',

            // Pengumuman
            'view pengumuman', 'add pengumuman', 'edit pengumuman', 'delete pengumuman',

            // Ruang Mahasiswa
            'view ruang mahasiswa',
            'add ormawa', 'edit ormawa', 'delete ormawa',
            'acc or reject repository practice',
            'add file akademik', 'edit file akademik', 'delete file akademik',

            // Struktural
            'view structural', 'add structural', 'edit structural', 'delete structural',

            // Tracer Study
            'view tracer', 'view request approval', 'acc or reject tracer',
            'add paket pertanyaan', 'edit paket pertanyaan', 'delete paket pertanyaan',

            // Mahasiswa
            'view mahasiswa', 'add mahasiswa', 'edit mahasiswa', 'delete mahasiswa',
            'export mahasiswa', 'import mahasiswa',

            // User
            'view user list', 'edit role to user', 'delete user',

            // Visi & Misi
            'view visi misi', 'edit visi misi',

            // Profil Lulusan
            'view profil lulusan', 'edit profil lulusan',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => strtolower($permission)]);
        }
    }
}
