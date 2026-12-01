<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class PortfolioController extends Controller
{
    /**
     * Store a newly uploaded portfolio item.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validatePortfolio($request);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('portfolios', 'public');
        }

        Portfolio::create([
            'device_name' => $validated['device_name'],
            'issue_summary' => $validated['issue_summary'],
            'duration' => '-',
            'category' => $validated['category'],
            'technician_note' => $validated['technician_note'],
            'image_path' => $imagePath,
        ]);

        return redirect()->back()->with('success', 'Foto dokumentasi perbaikan berhasil ditambahkan.');
    }

    /**
     * Update an existing portfolio item.
     */
    public function update(Request $request, Portfolio $portfolio): RedirectResponse
    {
        $validated = $this->validatePortfolio($request);

        $imagePath = $portfolio->image_path;
        if ($request->hasFile('image')) {
            if ($portfolio->image_path && Storage::disk('public')->exists($portfolio->image_path)) {
                Storage::disk('public')->delete($portfolio->image_path);
            }
            $imagePath = $request->file('image')->store('portfolios', 'public');
        }

        $portfolio->update([
            'device_name' => $validated['device_name'],
            'issue_summary' => $validated['issue_summary'],
            'category' => $validated['category'],
            'technician_note' => $validated['technician_note'],
            'image_path' => $imagePath,
        ]);

        return redirect()->back()->with('success', 'Dokumentasi perbaikan berhasil diperbarui.');
    }

    /**
     * Delete a portfolio item and its stored image file if present.
     */
    public function destroy(Portfolio $portfolio): RedirectResponse
    {
        if ($portfolio->image_path && Storage::disk('public')->exists($portfolio->image_path)) {
            Storage::disk('public')->delete($portfolio->image_path);
        }

        $portfolio->delete();

        return redirect()->back()->with('success', 'Foto dokumentasi berhasil dihapus.');
    }

    /**
     * Validate incoming portfolio request payload.
     *
     * @return array<string, mixed>
     */
    private function validatePortfolio(Request $request): array
    {
        return $request->validate([
            'device_name' => ['required', 'string', 'max:150'],
            'issue_summary' => ['required', 'string', 'max:255'],
            'category' => ['required', Rule::in(Portfolio::CATEGORIES)],
            'technician_note' => ['required', 'string', 'max:2000'],
            'image' => ['nullable', 'image', 'mimes:jpeg,jpg,png,webp', 'max:5120'],
        ], [
            'device_name.required' => 'Nama perangkat wajib diisi.',
            'issue_summary.required' => 'Ringkasan kerusakan wajib diisi.',
            'category.required' => 'Kategori wajib dipilih.',
            'technician_note.required' => 'Catatan teknisi wajib diisi.',
            'image.image' => 'File yang diunggah harus berupa gambar.',
            'image.max' => 'Ukuran gambar maksimal 5 MB.',
        ]);
    }
}
