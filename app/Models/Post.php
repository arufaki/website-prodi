<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'thread_id',
        'user_id',
        'content',
        'parent_id'
    ];

    public function thread()
    {
        return $this->belongsTo(Thread::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relasi ke komentar parent (komentar yang dibalas)
    public function parent()
    {
        return $this->belongsTo(Post::class, 'parent_id');
    }

    // Relasi ke balasan-balasannya
    public function replies()
    {
        return $this->hasMany(Post::class, 'parent_id');
    }

}