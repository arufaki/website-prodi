<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = [
        'kode', 'nama', 'sks', 'is_required'
    ];

    public function curriculumCourses()
    {
        return $this->hasMany(CurriculumCourse::class);
    }

    // Relasi untuk matkul yang memiliki prasyarat (sebagai course_id)
    public function prerequisites()
    {
        return $this->hasMany(CoursePrerequisites::class, 'course_id');
    }

    // Relasi untuk matkul yang menjadi prasyarat (sebagai prerequisite_course_id)
    public function prerequisiteFor()
    {
        return $this->hasMany(CoursePrerequisites::class, 'prerequisite_course_id');
    }

    // Helper method untuk mendapatkan daftar matkul prasyarat
    public function getPrerequisiteCourses()
    {
        return $this->prerequisites()->with('prerequisiteCourse')->get()->pluck('prerequisiteCourse');
    }

    // Helper method untuk mendapatkan matkul yang membutuhkan ini sebagai prasyarat
    public function getCoursesRequiringThis()
    {
        return $this->prerequisiteFor()->with('course')->get()->pluck('course');
    }
}
