<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\PortfolioController;
use App\Http\Controllers\Admin\ServiceController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

// Public Multi-Page Routes
Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/layanan', [PublicController::class, 'services'])->name('services');
Route::get('/galeri', [PublicController::class, 'gallery'])->name('gallery');
Route::get('/lokasi', [PublicController::class, 'location'])->name('location');

// Authenticated Admin Dashboard & CRUD Routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::post('/dashboard/portfolios', [PortfolioController::class, 'store'])->name('admin.portfolios.store');
    Route::put('/dashboard/portfolios/{portfolio}', [PortfolioController::class, 'update'])->name('admin.portfolios.update');
    Route::delete('/dashboard/portfolios/{portfolio}', [PortfolioController::class, 'destroy'])->name('admin.portfolios.destroy');

    Route::post('/dashboard/services', [ServiceController::class, 'store'])->name('admin.services.store');
    Route::put('/dashboard/services/{service}', [ServiceController::class, 'update'])->name('admin.services.update');
    Route::delete('/dashboard/services/{service}', [ServiceController::class, 'destroy'])->name('admin.services.destroy');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
