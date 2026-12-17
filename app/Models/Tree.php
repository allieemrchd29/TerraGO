<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tree extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'carbon_absorption_rate' => 'float',
    ];

    public function userTrees()
    {
        return $this->hasMany(UserTree::class);
    }
}