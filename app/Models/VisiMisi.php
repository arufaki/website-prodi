<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VisiMisi extends Model
{
    use HasFactory;

    protected $fillable = [
        'visi',
        'type',
        'content',
        'order'
    ];

    // Scope untuk mendapatkan visi
    public function scopeVisi($query)
    {
        return $query->where('type', 'visi');
    }

    // Scope untuk mendapatkan tujuan
    public function scopeTujuan($query)
    {
        return $query->where('type', 'tujuan')->orderBy('order');
    }

    // Scope untuk mendapatkan sasaran
    public function scopeSasaran($query)
    {
        return $query->where('type', 'sasaran')->orderBy('order');
    }
}
