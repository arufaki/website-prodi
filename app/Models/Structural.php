<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Structural extends Model
{
    protected $fillable = [
        'nidn',
        'name',
        'department',
        'position',
        'last_education',
        'research_field',
        'greeting_message',
        'image',
    ];
}
