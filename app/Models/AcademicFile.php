<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AcademicFile extends Model
{
    protected $table = 'academic_files';
    protected $fillable = ['name', 'file_path', 'created_at', 'updated_at'];
}
