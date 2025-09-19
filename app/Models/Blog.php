<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Blog extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'content',
        'category_id',
        'user_id',
        'thumbnail',
        'status',
        'published_at',
        'views',
    ];


     // Relasi ke author (user)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relasi ke category
    public function category()
    {
        return $this->belongsTo(BlogCategory::class, 'category_id');
    }

    // Relasi ke tags (many to many)
    public function tags()
    {
        return $this->belongsToMany(BlogTag::class, 'blog_tag_pivot');
    }

    // Relasi ke likes
    public function likes()
    {
        return $this->hasMany(BlogLike::class);
    }

    // Relasi ke comments
    public function comments()
    {
        return $this->hasMany(BlogComment::class);
    }

   
}
