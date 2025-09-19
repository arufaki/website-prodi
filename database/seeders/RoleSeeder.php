<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Role::create(['name' => 'superadmin']);
        Role::create(['name' => 'kaprodi']);
        Role::create(['name' => 'sekprodi']);
        Role::create(['name' => 'pembina mahasiswa']);
        Role::create(['name' => 'promosi prodi']);
        Role::create(['name' => 'penjamin mutu prodi']);
        Role::create(['name' => 'audit prodi']);
        Role::create(['name' => 'dosen']);
        Role::create(['name' => 'alumni']);
        Role::create(['name' => 'employer']);
        Role::create(['name' => 'viewer']);
        Role::create(['name' => 'mahasiswa']);
        
    }
}
