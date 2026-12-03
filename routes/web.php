<?php

use App\Http\Controllers\Admin\ActivityLogController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Admin\InstrumentController as AdminInstrumentController;
use App\Http\Controllers\Admin\PageContentController;
use App\Http\Controllers\Admin\TourSpotController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $contents = \App\Models\PageContent::all()->pluck('value', 'key');

    $instruments = \App\Models\Instrument::active()
        ->orderBy('id')
        ->limit(10)
        ->get()
        ->map(function ($instrument) {
            return [
                'id' => $instrument->id,
                'name' => $instrument->name,
                'category' => $instrument->category,
                'description' => $instrument->description,
                'function' => $instrument->function,
                'working_principle' => $instrument->working_principle,
                'image_url' => \App\Models\Instrument::resolveStorageUrl($instrument->image_path),
            ];
        });

    \App\Models\PageVisit::recordUnique('/');

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'contents' => $contents,
        'instruments' => $instruments,
    ]);
});

Route::get('/virtual-tour', function () {
    $spot = \App\Models\TourSpot::where('is_published', true)
        ->orderBy('order')
        ->orderBy('id')
        ->first();

    if ($spot && $spot->image_path) {
        $spot->image_path = \App\Models\Instrument::resolveStorageUrl($spot->image_path);
    }

    $instruments = \App\Models\Instrument::getActiveWithResolvedMedia();

    \App\Models\PageVisit::recordUnique('/virtual-tour');

    return Inertia::render('VirtualTour', [
        'tourSpot' => $spot,
        'initialInstruments' => $instruments,
        'focusInstrumentId' => request()->query('id') ? (int) request()->query('id') : null,
        'openPopup' => request()->boolean('popup'),
    ]);
});

/*
|--------------------------------------------------------------------------
| Admin Panel
|--------------------------------------------------------------------------
*/

Route::prefix('admin')->name('admin.')->middleware('auth')->group(function () {
    Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/visits-by-date', [AdminDashboardController::class, 'visitsByDate'])->name('visits-by-date');

    Route::get('instruments', [AdminInstrumentController::class, 'index'])->name('instruments');
    Route::post('instruments', [AdminInstrumentController::class, 'store']);
    Route::put('instruments/{instrument}', [AdminInstrumentController::class, 'update']);
    Route::delete('instruments/{instrument}', [AdminInstrumentController::class, 'destroy']);
    Route::patch('instruments/{instrument}/toggle', [AdminInstrumentController::class, 'toggle']);

    Route::get('tour-spots', [TourSpotController::class, 'index'])->name('tour-spots');
    Route::post('tour-spots', [TourSpotController::class, 'store']);
    Route::put('tour-spots/{tourSpot}', [TourSpotController::class, 'update']);
    Route::delete('tour-spots/{tourSpot}', [TourSpotController::class, 'destroy']);
    Route::patch('tour-spots/{tourSpot}/publish', [TourSpotController::class, 'publish']);
    Route::patch('tour-spots/update-coordinates/{instrument}', [TourSpotController::class, 'updateCoordinates']);

    Route::get('content', [PageContentController::class, 'index'])->name('content');
    Route::post('content', [PageContentController::class, 'update']);

    Route::get('logs', [ActivityLogController::class, 'index'])->name('logs');

    Route::get('users', [AdminUserController::class, 'index'])->name('users');
    Route::post('users', [AdminUserController::class, 'store']);
    Route::put('users/{user}', [AdminUserController::class, 'update']);
    Route::delete('users/{user}', [AdminUserController::class, 'destroy']);
    Route::patch('users/{user}/role', [AdminUserController::class, 'updateRole']);
    Route::post('users/{user}/reset-password', [AdminUserController::class, 'resetPassword']);
    Route::put('profile', [AdminUserController::class, 'updateProfile'])->name('profile.update');
    Route::put('profile/password', [AdminUserController::class, 'updatePassword'])->name('profile.password');
});

Route::get('/informasi-alat', function (\Illuminate\Http\Request $request) {
    $instruments = \App\Models\Instrument::getActiveWithResolvedMedia();
    return Inertia::render('InformasiAlat', [
        'instruments' => $instruments,
        'selectedId' => $request->query('id') ? (int) $request->query('id') : null,
    ]);
})->name('informasi-alat');

Route::get('/informasi-alat/{id}', function ($id) {
    $instruments = \App\Models\Instrument::getActiveWithResolvedMedia();
    return Inertia::render('InformasiAlat', [
        'instruments' => $instruments,
        'selectedId' => (int) $id,
    ]);
});

Route::get('/detail-kerja-alat', function (\Illuminate\Http\Request $request) {
    $instruments = \App\Models\Instrument::getActiveWithResolvedMedia();
    $id = $request->query('id') ? (int) $request->query('id') : null;
    $instrument = $id ? $instruments->firstWhere('id', $id) : $instruments->first();

    return Inertia::render('DetailKerjaAlat', [
        'instrument' => $instrument ?: $instruments->first(),
        'instruments' => $instruments,
    ]);
})->name('detail-kerja-alat');

Route::get('/detail-kerja-alat/{id}', function ($id) {
    $instruments = \App\Models\Instrument::getActiveWithResolvedMedia();
    $instrument = $instruments->firstWhere('id', (int) $id) ?: $instruments->first();

    return Inertia::render('DetailKerjaAlat', [
        'instrument' => $instrument ?: $instruments->first(),
        'instruments' => $instruments,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
