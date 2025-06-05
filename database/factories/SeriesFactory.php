<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Report;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Series>
 */
class SeriesFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'series_name' => fake()->word(),
            'season_number' => fake()->randomDigitNotZero(),
            'episode_range' => fake()->randomDigitNotZero(),
            'category_id' => Category::inRandomOrder()->first()->id,
            'report_id' => Report::inRandomOrder()->first()->id
        ];
    }
}
