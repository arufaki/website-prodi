<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TagPivotSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('blog_tag_pivot')->insert([
            ['id' => 1, 'blog_id' => 1, 'blog_tag_id' => 1, 'created_at' => null, 'updated_at' => null],
            ['id' => 2, 'blog_id' => 1, 'blog_tag_id' => 3, 'created_at' => null, 'updated_at' => null],
            ['id' => 3, 'blog_id' => 1, 'blog_tag_id' => 5, 'created_at' => null, 'updated_at' => null],
            ['id' => 4, 'blog_id' => 2, 'blog_tag_id' => 2, 'created_at' => null, 'updated_at' => null],
            ['id' => 5, 'blog_id' => 2, 'blog_tag_id' => 6, 'created_at' => null, 'updated_at' => null],
            ['id' => 6, 'blog_id' => 2, 'blog_tag_id' => 5, 'created_at' => null, 'updated_at' => null],
            ['id' => 7, 'blog_id' => 3, 'blog_tag_id' => 2, 'created_at' => null, 'updated_at' => null],
            ['id' => 8, 'blog_id' => 3, 'blog_tag_id' => 7, 'created_at' => null, 'updated_at' => null]
        ]);
    }
}
