<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Instrument;
use App\Models\PageVisit;
use App\Models\TourSpot;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class AdminDashboardController extends Controller
{
    public function index()
    {
        $totalInstruments = Instrument::count();
        $activeInstruments = Instrument::where('status', 'aktif')->count();
        $totalTourSpots = TourSpot::count();
        $publishedTourSpots = TourSpot::where('is_published', true)->count();

        $todayVisits = PageVisit::whereDate('visited_at', Carbon::today())->count();
        $monthVisits = PageVisit::whereBetween('visited_at', [
            Carbon::now()->startOfMonth(),
            Carbon::now(),
        ])->count();

        $rawVisitTrend = PageVisit::selectRaw('DATE(visited_at) as date, COUNT(*) as total')
            ->where('visited_at', '>=', Carbon::now()->subDays(13)->startOfDay())
            ->groupBy('date')
            ->orderBy('date')
            ->pluck('total', 'date');

        $visitTrend = collect(range(13, 0))->map(function ($daysAgo) use ($rawVisitTrend) {
            $date = Carbon::now()->subDays($daysAgo)->toDateString();
            return [
                'date' => $date,
                'total' => (int) ($rawVisitTrend[$date] ?? 0),
            ];
        })->values();

        try {
            $weather = Http::timeout(8)
                ->acceptJson()
                ->get('https://api.bmkg.go.id/publik/prakiraan-cuaca', [
                    'adm4' => config('services.bmkg.adm4', '35.15.17.2015'),
                ]);

            if ($weather->successful()) {
                $raw = $weather->json();
                $current = $raw['data'][0]['cuaca'][0][0] ?? null;
                $latestWeather = $current ? [
                    'temperature' => $current['t'] ?? null,
                    'humidity' => $current['hu'] ?? null,
                    'wind_speed' => $current['ws'] ?? null,
                    'wind_direction' => $current['wd'] ?? null,
                    'weather_desc' => $current['weather_desc'] ?? null,
                    'icon_url' => $current['image'] ?? null,
                    'location' => ($raw['lokasi']['kecamatan'] ?? null) . ', ' . ($raw['lokasi']['provinsi'] ?? ''),
                    'updated_at' => $current['analysis_date'] ?? null,
                ] : null;
            }
        } catch (\Throwable) {
            $latestWeather = null;
        }

        $latestActivity = ActivityLog::with('user')
            ->latest()
            ->limit(8)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalInstruments' => $totalInstruments,
                'activeInstruments' => $activeInstruments,
                'totalTourSpots' => $totalTourSpots,
                'publishedTourSpots' => $publishedTourSpots,
                'todayVisits' => $todayVisits,
                'monthVisits' => $monthVisits,
                'visitTrend' => $visitTrend,
                'latestWeather' => $latestWeather,
            ],
            'latestActivity' => $latestActivity,
        ]);
    }

    public function visitsByDate(\Illuminate\Http\Request $request)
    {
        $request->validate([
            'date' => 'required|date_format:Y-m-d',
        ]);

        $date = $request->input('date');

        $visits = PageVisit::whereDate('visited_at', $date)
            ->orderBy('visited_at', 'desc')
            ->get(['id', 'page', 'ip_address', 'user_agent', 'visited_at']);

        $summary = [
            'total' => $visits->count(),
            'home' => $visits->where('page', '/')->count(),
            'virtual_tour' => $visits->where('page', '/virtual-tour')->count(),
            'other' => $visits->whereNotIn('page', ['/', '/virtual-tour'])->count(),
        ];

        return response()->json([
            'date' => $date,
            'summary' => $summary,
            'visits' => $visits,
        ]);
    }
}