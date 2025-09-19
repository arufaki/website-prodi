<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ormawa extends Model
{
    protected $table = 'ormawas';
    protected $fillable = [
        'nama',
        'deskripsi',
        'logo',
        'est',
        'visi',
        'misi', 
        'created_at',
        'updated_at'
    ];
}
