<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuestionPackage extends Model
{

    protected $fillable = ['name', 'year', 'is_active', 'respondent_type'];

    public function questions()
    {
        return $this->hasMany(Question::class, 'package_id');
    }

    public function answers()
    {
        return $this->hasMany(AnswerSubmission::class, 'package_id');
    }


}
