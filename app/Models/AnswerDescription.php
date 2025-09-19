<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnswerDescription extends Model
{
    protected $fillable = [
        'user_id', 
        'package_id', 
        'question_id',
        'is_approved', 
        'is_declined', 
        'decline_reason'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function package()
    {
        return $this->belongsTo(QuestionPackage::class);
    }

    public function question()
    {
        return $this->belongsTo(Question::class);
    }

    public function answerSubmissions()
    {
        return $this->hasMany(AnswerSubmission::class);
    }
}
