<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ReportResource extends JsonResource
{
    public static $wrap = false;
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $this->load(['series.category', 'movies.category']);

        $content = [
            'categories_series' => [],
            'categories_movies' => [],
        ];

        // Group series by category
        foreach ($this->series as $series) {
            $categoryId = $series->category->id;

            // Initialize the category array if it doesn't exist
            if (!isset($content['categories_series'][$categoryId])) {
                $content['categories_series'][$categoryId] = [
                    'category' => $series->category,
                    'items' => [],
                ];
            }

            // Add series to the category items
            $content['categories_series'][$categoryId]['items'][] = $series;
        }

        // Group movies by category
        foreach ($this->movies as $movie) {
            $categoryId = $movie->category->id;

            // Initialize the category array if it doesn't exist
            if (!isset($content['categories_movies'][$categoryId])) {
                $content['categories_movies'][$categoryId] = [
                    'category' => $movie->category,
                    'items' => [],
                ];
            }

            // Add movie to the category items
            $content['categories_movies'][$categoryId]['items'][] = $movie;
        }

        // Re-index the content arrays to be plain arrays
        $content['categories_series'] = array_values($content['categories_series']);
        $content['categories_movies'] = array_values($content['categories_movies']);

        return [
            'id' => $this->id,
            'user_id' => new UserResource($this->user),
            'content' => $content,
            'created_at' => (new Carbon($this->created_at))->format('Y-m-d'),
            'updated_at' => (new Carbon($this->updated_at))->format('Y-m-d'),
        ];
    }
}
