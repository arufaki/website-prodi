<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Semester extends Model
{
    protected $fillable = [
        'nama', 'tipe'
    ];

    public function curriculumCourses()
    {
        return $this->hasMany(CurriculumCourse::class);
    }
}
