<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PageContent;
use App\Services\ActivityLogger;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PageContentController extends Controller
{
    public function index()
    {
        $all = PageContent::all();
        $contents = $all->pluck('value', 'key');

        // Extract Dynamic Features (ordered by key or id)
        $features = [];
        // Look for keys like feature_1_title, feature_2_title...
        $featureIndexes = [];
        foreach ($contents->keys() as $k) {
            if (preg_match('/^feature_(\d+)_title$/', $k, $m)) {
                $featureIndexes[] = (int) $m[1];
            }
        }
        sort($featureIndexes);
        if (empty($featureIndexes)) {
            $featureIndexes = [1, 2, 3, 4];
        }
        foreach ($featureIndexes as $idx) {
            $features[] = [
                'id' => $idx,
                'title' => $contents->get("feature_{$idx}_title", ''),
                'desc' => $contents->get("feature_{$idx}_desc", ''),
            ];
        }

        // Extract Dynamic FAQs
        $faqs = [];
        $faqIndexes = [];
        foreach ($contents->keys() as $k) {
            if (preg_match('/^faq_(\d+)_q$/', $k, $m)) {
                $faqIndexes[] = (int) $m[1];
            }
        }
        sort($faqIndexes);
        if (empty($faqIndexes)) {
            $faqIndexes = [1, 2, 3, 4];
        }
        foreach ($faqIndexes as $idx) {
            $faqs[] = [
                'id' => $idx,
                'q' => $contents->get("faq_{$idx}_q", ''),
                'a' => $contents->get("faq_{$idx}_a", ''),
            ];
        }

        return Inertia::render('Admin/PageContent', [
            'contents' => $contents,
            'features' => $features,
            'faqs' => $faqs,
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'contents' => 'required|array',
            'contents.*' => 'nullable|string',
            'about_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:10240',
            'features' => 'nullable|array',
            'faqs' => 'nullable|array',
        ]);

        // Update single key-value contents
        foreach ($validated['contents'] as $key => $value) {
            // Ignore feature_, faq_, and about_image_url if a new image was just uploaded
            if (preg_match('/^(feature_|faq_)/', $key)) {
                continue;
            }
            if ($key === 'about_image_url' && $request->hasFile('about_image')) {
                continue;
            }
            PageContent::updateOrCreate(
                ['key' => $key],
                ['value' => $value ?? '', 'group' => 'general']
            );
        }

        // Handle About Image upload if provided
        if ($request->hasFile('about_image')) {
            $path = $request->file('about_image')->store('about', 'public');
            $fullUrl = \Illuminate\Support\Facades\Storage::disk('public')->url($path);
            PageContent::updateOrCreate(
                ['key' => 'about_image_url'],
                ['value' => $fullUrl, 'group' => 'about']
            );
        }

        // Handle dynamic Features (Clear existing feature_* and rewrite)
        if ($request->has('features') && is_array($request->features)) {
            PageContent::where('key', 'like', 'feature_%')->delete();
            $fIdx = 1;
            foreach ($request->features as $item) {
                if (!empty($item['title']) || !empty($item['desc'])) {
                    PageContent::create([
                        'key' => "feature_{$fIdx}_title",
                        'value' => $item['title'] ?? '',
                        'group' => 'features',
                    ]);
                    PageContent::create([
                        'key' => "feature_{$fIdx}_desc",
                        'value' => $item['desc'] ?? '',
                        'group' => 'features',
                    ]);
                    $fIdx++;
                }
            }
        }

        // Handle dynamic FAQs (Clear existing faq_* and rewrite)
        if ($request->has('faqs') && is_array($request->faqs)) {
            PageContent::where('key', 'like', 'faq_%')->delete();
            $qIdx = 1;
            foreach ($request->faqs as $item) {
                if (!empty($item['q']) || !empty($item['a'])) {
                    PageContent::create([
                        'key' => "faq_{$qIdx}_q",
                        'value' => $item['q'] ?? '',
                        'group' => 'faq',
                    ]);
                    PageContent::create([
                        'key' => "faq_{$qIdx}_a",
                        'value' => $item['a'] ?? '',
                        'group' => 'faq',
                    ]);
                    $qIdx++;
                }
            }
        }

        ActivityLogger::record('update', PageContent::class, null, "Memperbarui konten halaman beranda");

        return redirect()->route('admin.content')->with('success', 'Konten halaman beranda berhasil diperbarui.');
    }
}