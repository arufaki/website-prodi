<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CoursePrerequisites extends Model
{
    protected $table = 'course_prerequisites';
    
    protected $fillable = [
        'course_id',
        'prerequisite_course_id'
    ];

    // Relasi ke Course (matkul yang punya prasyarat)
    public function course()
    {
        return $this->belongsTo(Course::class, 'course_id');
    }

    // Relasi ke Course (matkul yang jadi prasyarat)
    public function prerequisiteCourse()
    {
        return $this->belongsTo(Course::class, 'prerequisite_course_id');
    }
}
