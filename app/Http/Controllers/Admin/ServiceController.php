<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ServiceController extends Controller
{
    /**
     * Store a newly created service.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateService($request);

        Service::create([
            'name' => $validated['name'],
            'category' => $validated['category'],
            'description' => $validated['description'],
            'icon_name' => $validated['icon_name'],
            'estimated_time' => '-',
            'starting_price' => 0,
        ]);

        return redirect()->back()->with('success', 'Layanan baru berhasil ditambahkan.');
    }

    /**
     * Update the specified service.
     */
    public function update(Request $request, Service $service): RedirectResponse
    {
        $validated = $this->validateService($request);

        $service->update([
            'name' => $validated['name'],
            'category' => $validated['category'],
            'description' => $validated['description'],
            'icon_name' => $validated['icon_name'],
        ]);

        return redirect()->back()->with('success', 'Data layanan berhasil diperbarui.');
    }

    /**
     * Remove the specified service.
     */
    public function destroy(Service $service): RedirectResponse
    {
        $service->delete();

        return redirect()->back()->with('success', 'Layanan berhasil dihapus.');
    }

    /**
     * Validate incoming service request payload.
     *
     * @return array<string, mixed>
     */
    private function validateService(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'category' => ['required', Rule::in(Service::CATEGORIES)],
            'description' => ['required', 'string', 'max:1000'],
            'icon_name' => ['required', 'string', 'max:60'],
        ], [
            'name.required' => 'Nama layanan wajib diisi.',
            'category.required' => 'Kategori wajib dipilih.',
            'description.required' => 'Daftar kerusakan / deskripsi layanan wajib diisi.',
        ]);
    }
}
