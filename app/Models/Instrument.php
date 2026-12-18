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

    /**
     * Filter hanya alat dengan status aktif.
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'aktif');
    }

    /**
     * Ambil daftar alat aktif beserta URL media yang sudah di-resolve.
     */
    public static function getActiveWithResolvedMedia()
    {
        return static::active()
            ->orderBy('id')
            ->get()
            ->map(function ($inst) {
                $inst->image_path = static::resolveStorageUrl($inst->image_path);
                $inst->audio_path = static::resolveStorageUrl($inst->audio_path);
                return $inst;
            });
    }

    /**
     * Ubah path file storage relatif menjadi URL relatif yang aman untuk berbagai host/port lokal.
     */
    public static function resolveStorageUrl(?string $path): ?string
    {
        if (!$path) {
            return null;
        }
        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
            return $path;
        }

        return '/storage/' . ltrim($path, '/');
    }
}
