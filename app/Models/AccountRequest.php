<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AccountRequest extends Model
{
    protected $fillable = [
        'user_id',
        'requested_user_id',
    ];


    public function requester() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function requested() { 
        return $this->belongsTo(User::class, 'requested_user_id');
    }

}
