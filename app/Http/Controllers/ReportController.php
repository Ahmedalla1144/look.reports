<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Http\Requests\StoreReportRequest;
use App\Http\Requests\UpdateReportRequest;
use App\Http\Resources\ReportResource;
use App\Models\Category;
use App\Models\Movie;
use App\Models\Series;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReportController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query = Report::query();
        $query = $query->where('user_id', Auth::user()->id)->orderByDesc('updated_at');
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

        $reports = ReportResource::collection($query->get());

        $searchParam = request()->query() ?: null;

        return Inertia::render('Reports/Index', compact('reports', 'searchParam'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::all();
        $series = Series::all();
        return Inertia::render('Reports/Create', compact('categories', 'series'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreReportRequest $request)
    {

        $validated = $request->validated();
        $validated = array_filter($validated);

        $user_id = Auth::id();

        $category = Category::firstOrCreate(
            ['name' => $validated['categoryName']],
            ['user_id' => $user_id]
        );


        $report = Report::where('user_id', $user_id)->orderBy("updated_at", "desc")->first();


        // if user don't have an old report and didn't select new report option.
        if (!$report && !$request->get("newReport")) {
            return redirect()->back()->with("error", "Can't Add Without Creating Report, Please Check Create New Report.");
        }
        // if user select new report.
        elseif ($request->get('newReport')) {
            $report = Report::create(['user_id' => $user_id, 'report_date' => now()]);
        }

        if ($validated['type'] === 'movie') {
            $movie_id = Movie::create([
                'name' => $validated['movieName'],
                'category_id' => $category->id,
                'report_id' => $report->id
            ])->id;

            $content[] = [
                'type' => 'Movie',
                'category_id' => $category->id,
                'movie_id' => $movie_id,
            ];
        } elseif ($validated['type'] === 'series') {
            foreach ($validated['seasons'] as $key => $value) {
                $series_id = Series::create([
                    'series_name' => $validated['seriesName'],
                    'season_number' => $value['season_number'],
                    'episode_range' => $value['episode_range'],
                    'category_id' => $category->id,
                    'report_id' => $report->id,
                ])->id;

                $content[] = [
                    'type' => 'Series',
                    'category_id' => $category->id,
                    'series_id' => $series_id,
                ];
            };
        }

        $existingContent = json_decode($report->content, true) ?: [];
        $updatedContent = array_merge($existingContent, $content);

        $report->content = json_encode($updatedContent);
        $report->save();

        $type = ucfirst($validated['type']);
        $name = $validated['movieName'] ?? $validated['seriesName'];

        return redirect()->back()->with('success', "$type $name added successfully");
    }

    /**
     * Display the specified resource.
     */
    public function show(Report $report)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Report $report)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateReportRequest $request, Report $report)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Report $report)
    {
        //
    }

    public function lastReport()
    {
        $lastReport = Report::where('user_id', Auth::user()->id)->orderBy('created_at', 'desc')->first();

        $lastReport = $lastReport ? ReportResource::make($lastReport) : null;

        return Inertia::render('Reports/LastReport', compact('lastReport'));
    }
}
