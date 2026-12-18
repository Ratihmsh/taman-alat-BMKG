<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageVisit extends Model
{
    protected $fillable = [
        'page',
        'ip_address',
        'user_agent',
        'visited_at',
    ];

    public $timestamps = false;

    protected $casts = [
        'visited_at' => 'datetime',
    ];

    /**
     * Record a unique page visit per day per visitor (session + IP/User-Agent).
     */
    public static function recordUnique(string $page): void
    {
        $ip = request()->ip();
        $userAgent = request()->userAgent();
        $today = now()->toDateString();

        $sessionKey = 'visited_page_' . md5($page . '|' . ($ip ?? '') . '|' . $today);

        if (session()->has($sessionKey)) {
            return;
        }

        $alreadyVisitedToday = static::where('page', $page)
            ->whereDate('visited_at', $today)
            ->where('ip_address', $ip)
            ->where('user_agent', $userAgent)
            ->exists();

        if (! $alreadyVisitedToday) {
            static::create([
                'page' => $page,
                'ip_address' => $ip,
                'user_agent' => $userAgent,
            ]);
        }

        session()->put($sessionKey, true);
    }
}