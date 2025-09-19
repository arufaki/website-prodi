<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogComment extends Model
{
    protected $fillable = [
        'blog_id',
        'user_id',
        'content',
        'parent_id'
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

    // Relasi untuk komentar balasan
    public function replies()
    {
        return $this->hasMany(BlogComment::class, 'parent_id');
    }

    // Relasi ke komentar induk
    public function parent()
    {
        return $this->belongsTo(BlogComment::class, 'parent_id');
    }

    // Relasi ke likes
    public function likes()
    {
        return $this->hasMany(CommentLike::class, 'comment_id');
    }
}
