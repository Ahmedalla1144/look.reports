<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Movie;
use App\Models\Report;
use App\Models\Series;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory(10)
            ->has(Category::factory(10))
            ->has(Report::factory(10)
                ->has(Series::factory(5))
                ->has(Movie::factory(5)))
            ->create();

        User::factory()
            ->has(Category::factory(10))
            ->has(
                Report::factory(10)
                    ->has(Series::factory(5))
                    ->has(Movie::factory(5))
            )->create([
                'name' => 'Ahmed Alaa',
                'email' => 'ahmed.alla56756@gmail.com',
                'password' => bcrypt('password'),
                'role' => 'super_admin',
                'email_verified_at' => now(),
                'company' => 'var'
            ]);
            User::factory()->create([
                'name' => 'Ahmed Alaa',
                'email' => 'ahmedd.alla56756@gmail.com',
                'password' => bcrypt('password'),
                'role' => 'admin',
                'email_verified_at' => now(),
                'company' => 'var'
            ]);


        $reports = Report::get();
        foreach ($reports as $report) {
            $content = [];
            $series_report = Series::where('report_id', $report->id)->get();
            $movies_report = Movie::where('report_id', $report->id)->get();

            foreach ($series_report as $series) {
                $content[] = [
                    'type' => 'Series',
                    'category_id' => $series->category_id,
                    'series_id' => $series->id,
                ];
            }
            foreach ($movies_report as $movie) {
                $content[] = [
                    'type' => 'Movie',
                    'category_id' => $movie->category_id,
                    'movie_id' => $movie->id,
                ];
            }
            $report->update(['content' => $content]);
        }
    }
}
