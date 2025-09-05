<?php

namespace App\Http\Controllers;

use App\Http\Resources\ReportResource;
use App\Http\Resources\UserResource;
use App\Models\Report;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $usersReportsCount = User::select('id', 'name', 'role')->withCount('reports')->having('reports_count', '>', 0)->get();
        return Inertia::render('Dashboard')->with(compact('usersReportsCount'));
    }

    public function show(User $user)
    {
        $user = UserResource::make($user);


        $query = Report::query();
        $query = $query->where('user_id', $user->id)->orderByDesc('created_at');
        $search = request("search");
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('movies', function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%");
                })->orWhereHas('series', function ($query) use ($search) {
                    $query->where('series_name', 'like', "%{$search}%");
                });
            });
        }
        $user_reports = ReportResource::collection($query->get());

        $searchParam = request()->query() ?: null;
        return Inertia::render('Reports/UserReports', compact('user_reports', 'user', 'searchParam'));
    }
}
