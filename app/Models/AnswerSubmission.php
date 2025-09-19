<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class AnswerSubmission extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id', 'package_id', 'question_id', 'answer',
        'answer_description_id'
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function package() { return $this->belongsTo(QuestionPackage::class); }
    public function question() { return $this->belongsTo(Question::class); }
    public function answerDescription() { return $this->belongsTo(AnswerDescription::class); }
}