<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Instrument extends Model
{
    protected $fillable = [
        'name',
        'description',
        'function',
        'working_principle',
        'guide_title',
        'observer_tips',
        'simulation_steps',
        'measurement_parameters',
        'category',
        'status',
        'image_path',
        'audio_path',
        'pitch',
        'yaw',
    ];

    protected $casts = [
        'simulation_steps' => 'array',
        'measurement_parameters' => 'array',
        'pitch' => 'float',
        'yaw' => 'float',
    ];
}
