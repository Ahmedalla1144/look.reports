<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MovieController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SeriesController;
use App\Http\Middleware\Admin;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('dashboard.index');
});


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('last-report', [ReportController::class, 'lastReport'])->name('reports.lastReport');
    Route::resource('reports', ReportController::class);
    Route::resource('category', CategoryController::class)->only(['edit', 'update']);
    Route::resource('series', SeriesController::class)->only(['edit', 'update']);
    Route::resource('movie', MovieController::class)->only(['edit', 'update']);

    Route::middleware(Admin::class)->group(function () {
        //dashboard
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard.index');
        Route::get('dashboard/reports/{user}', [DashboardController::class, 'show'])->name('dashboard.show');

        Route::post('/admin/update-role', [AdminController::class, 'updateRole'])->name('admin.updateRole');
        Route::resource('admin', AdminController::class)->middleware(Admin::class);
    });
});

require __DIR__ . '/auth.php';
