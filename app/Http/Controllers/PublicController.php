<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    /**
     * Render the home page (/).
     */
    public function home(): Response
    {
        $latestPortfolios = Portfolio::latest('id')->take(4)->get();
        $services = Service::orderBy('id')->get();

        return Inertia::render('Home', [
            'latestPortfolios' => $latestPortfolios,
            'servicesCount' => $services->count(),
            'portfoliosCount' => Portfolio::count(),
        ]);
    }

    /**
     * Render the services catalog page (/layanan).
     */
    public function services(Request $request): Response
    {
        $allowedCategories = array_merge(['Semua'], Service::CATEGORIES);
        $requestedCategory = $request->query('kategori', 'Semua');
        $initialCategory = in_array($requestedCategory, $allowedCategories, true)
            ? $requestedCategory
            : 'Semua';

        return Inertia::render('Services', [
            'services' => Service::orderBy('id')->get(),
            'initialCategory' => $initialCategory,
        ]);
    }

    /**
     * Render the photo gallery page (/galeri).
     */
    public function gallery(Request $request): Response
    {
        $allowedCategories = array_merge(['Semua'], Portfolio::CATEGORIES);
        $requestedCategory = $request->query('kategori', 'Semua');
        $initialCategory = in_array($requestedCategory, $allowedCategories, true)
            ? $requestedCategory
            : 'Semua';

        return Inertia::render('Gallery', [
            'portfolios' => Portfolio::latest('id')->get(),
            'initialCategory' => $initialCategory,
        ]);
    }

    /**
     * Render the location & contact page (/lokasi).
     */
    public function location(): Response
    {
        return Inertia::render('Location');
    }
}
