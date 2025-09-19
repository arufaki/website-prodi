<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RepositoryPractice extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'file_path',
        'type',
        'status',
        'admin_notes',
        'approved_at',
    ];

    protected $casts = [
        'approved_at' => 'datetime',
    ];

    // Relasi ke user yang mengupload
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
