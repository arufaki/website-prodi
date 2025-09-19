<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogTag extends Model
{
    protected $fillable = [
        'name',
        'slug'
    ];

    // Relasi ke blogs (many to many)
    public function blogs()
    {
        return $this->belongsToMany(Blog::class, 'blog_tag_pivot');
    }
}
