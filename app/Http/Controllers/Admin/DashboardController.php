<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use App\Models\Service;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Render the admin dashboard with gallery and services data.
     */
    public function index(): Response
    {
        return Inertia::render('Dashboard', [
            'portfolios' => Portfolio::latest('id')->get(),
            'services' => Service::latest('id')->get(),
        ]);
    }
}
