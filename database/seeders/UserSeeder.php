<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::create([
            'name' => 'myAdmin',
            'email' => 'admin@example.com',
            'password' => Hash::make('123123'),
            'avatar' => 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/John_Doe%2C_born_John_Nommensen_Duchac.jpg/1200px-John_Doe%2C_born_John_Nommensen_Duchac.jpg',
            'bio' => 'I am a software engineer',
            'phone' => '081234567890',
            'address' => 'Jl. Raya No. 123',
            'city' => 'Jakarta',
            'state' => 'DKI Jakarta',
            'zip' => '12345',
        ]);

        $admin->assignRole(['superadmin', 'kaprodi', 'sekprodi', 'alumni', 'viewer']);
    }
}
