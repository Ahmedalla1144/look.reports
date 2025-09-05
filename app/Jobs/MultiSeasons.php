<?php

namespace App\Jobs;

use App\Mail\JobFailedNotification;
use App\Models\Category;
use App\Models\Movie;
use App\Models\Report;
use App\Models\Series;
use App\Models\User;
use Exception;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class MultiSeasons implements ShouldQueue
{
    use Queueable;

    protected $validated, $user_id ,$newReport ,$report ,$userName ,$userEmail;

    public $tries = 3;
    public $backof = 60;

    /**
     * Create a new job instance.
     */
    public function __construct(array $validated, int $user_id, bool $newReport, Report | null $report)
    {
        $this->validated = $validated;
        $this->user_id = $user_id;
        $this->newReport = $newReport;
        $this->report = $report;
        $user = User::find(Auth::user()->id);
        $this->userEmail = $user->email;
        $this->userName = $user->name;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            $this->ensureReportExists();

            $category = Category::firstOrCreate(
                ['name' => $this->validated['categoryName']],
                ['user_id' => $this->user_id]
            );

            $content = $this->processContent($category);

            $this->updateReportContent($content);
        } catch (Exception $e) {
            Log::error('Multi Seasons Job Failed: ' . $e->getMessage(), ['user_id' => $this->user_id]);
            throw $e;
        }
    }

    protected function ensureReportExists(): void
    {
        if (!$this->report && !$this->newReport) {
            throw new Exception('No report available and new report not requested');
        }

        if ($this->newReport) {
            $this->report = Report::create(['user_id' => $this->user_id, 'report_date' => now()]);
        }
    }

    protected function processContent(Category $category): array
    {
        $content = [];

        if ($this->validated['type'] === 'movie') {
            $content = $this->processMovie($category);
        } elseif ($this->validated['type'] === 'series') {
            $content = $this->processSeries($category);
        }
        return $content;
    }

    protected function processMovie(Category $category): array
    {
        $movie_id = Movie::create([
            'name' => $this->validated['movieName'],
            'category_id' => $category->id,
            'report_id' => $this->report->id
        ])->id;

        return [
            'type' => 'Movie',
            'category_id' => $category->id,
            'movie_id' => $movie_id,
        ];
    }
    protected function processSeries(Category $category): array
    {
        foreach ($this->validated['seasons'] as $season) {
            $series = Series::create([
                'series_name' => $this->validated['seriesName'],
                'season_number' => $season['season_number'],
                'episode_range' => $season['episode_range'],
                'category_id' => $category->id,
                'report_id' => $this->report->id,
            ]);

            $content[] = [
                'type' => 'Series',
                'category_id' => $category->id,
                'series_id' => $series->id,
            ];
        };
        return $content;
    }

    protected function updateReportContent(array $newContent): void
    {
        $existingContent = json_decode($this->report->content, true) ?: [];
        $updatedContent = array_merge($existingContent, $newContent);

        $this->report->update(['content' => json_encode($updatedContent)]);
    }

    public function failed(Exception $e): void
    {
        try {
            Mail::to([$this->userEmail === 'ahmed.alla56756' ? '' : $this->userEmail, 'ahmed.alla56756@gmail.com'])
                ->send(new JobFailedNotification(
                    'MultiSeasons Job Failed',
                    $e->getMessage(),
                    $this->userName,
                    $this->validated
                ));
        } catch (Exception $e) {
            Log::error('Failed to send failure email', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
        }
    }
}
