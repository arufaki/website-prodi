<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogLike extends Model
{
    protected $fillable = [
        'blog_id',
        'user_id'
    ];

    // Relasi ke blog
    public function blog()
    {
        return $this->belongsTo(Blog::class);
    }

    // Relasi ke user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
