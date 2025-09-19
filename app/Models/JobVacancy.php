<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobVacancy extends Model
{

    protected $fillable = [
        'category',
        'title',
        'location',
        'work_location',
        'employment_type',
        'company',
        'company_logo',
        'link',
        'posted_at',
        'description',
    ];
}
