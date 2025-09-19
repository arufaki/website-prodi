<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CurriculumCourse extends Model
{
    protected $fillable = [
        'curriculum_id', 'semester_id', 'course_id', 'urutan'
    ];

    public function curriculum()
    {
        return $this->belongsTo(Curriculum::class);
    }

    public function semester()
    {
        return $this->belongsTo(Semester::class);
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }
}
