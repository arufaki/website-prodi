<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{

    protected $fillable = ['package_id', 'question_text', 'input_type', 'is_required'];

    public function package()
    {
        return $this->belongsTo(QuestionPackage::class, 'package_id');
    }

    public function options()
    {
        return $this->hasMany(QuestionOption::class);
    }

    public function answers()
    {
        return $this->hasMany(AnswerSubmission::class);
    }

}

