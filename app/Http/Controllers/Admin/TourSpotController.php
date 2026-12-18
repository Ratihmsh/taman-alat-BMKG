<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TourSpot;
use App\Services\ActivityLogger;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class TourSpotController extends Controller
{
    public function index()
    {
        $tourSpots = TourSpot::orderBy('order')->orderBy('id')->get()->map(function ($spot) {
            $image_url = $spot->image_path;
            if ($image_url && !str_starts_with($image_url, 'http://') && !str_starts_with($image_url, 'https://') && !str_starts_with($image_url, '/')) {
                $image_url = Storage::disk('public')->url($image_url);
            }
            return [
                'id' => $spot->id,
                'name' => $spot->name,
                'description' => $spot->description,
                'is_published' => $spot->is_published,
                'order' => $spot->order,
                'image_path' => $image_url,
            ];
        });

        return Inertia::render('Admin/TourSpots', [
            'tourSpots' => $tourSpots,
            'instruments' => \App\Models\Instrument::where('status', 'aktif')->get(['id', 'name', 'category', 'pitch', 'yaw']),
        ]);
    }

    public function update(Request $request, TourSpot $tourSpot)
    {
        $data = $this->validateData($request);

        if ($request->hasFile('image_path')) {
            $this->deleteStoredFile($tourSpot->image_path);
            $data['image_path'] = $request->file('image_path')->store('tour_spots', 'public');
        }

        $tourSpot->update($data);

        ActivityLogger::record('update', TourSpot::class, $tourSpot->id, "Mengubah titik tur '{$tourSpot->name}'");

        return redirect()->route('admin.tour-spots')->with('success', 'Titik tur berhasil diperbarui.');
    }

    public function updateCoordinates(Request $request, \App\Models\Instrument $instrument)
    {
        $validated = $request->validate([
            'pitch' => 'required|numeric',
            'yaw' => 'required|numeric',
        ]);

        $instrument->update([
            'pitch' => $validated['pitch'],
            'yaw' => $validated['yaw'],
        ]);

        ActivityLogger::record('update', \App\Models\Instrument::class, $instrument->id, "Mengatur koordinat 360° alat '{$instrument->name}' (Pitch: {$validated['pitch']}, Yaw: {$validated['yaw']})");

        return back()->with('success', "Titik koordinat 360° untuk alat '{$instrument->name}' berhasil disimpan.");
    }

    protected function validateData(Request $request): array
    {
        return $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_published' => 'nullable|boolean',
            'order' => 'nullable|integer|min:0',
            'image_path' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:20480',
        ]);
    }

    protected function deleteStoredFile(?string $path): void
    {
        if ($path && str_starts_with($path, 'tour_spots')) {
            Storage::disk('public')->delete($path);
        }
    }
}