<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Curriculum extends Model
{
    protected $table = 'curriculums';
    
    protected $fillable = [
        'nama', 'tahun', 'is_active'
    ];

    public function curriculumCourses()
    {
        return $this->hasMany(CurriculumCourse::class);
    }
}
