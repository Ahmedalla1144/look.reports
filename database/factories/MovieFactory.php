<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Report;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Movie>
 */
class MovieFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => implode(' ', fake()->words(2)),
            'category_id' => Category::inRandomOrder()->first()->id,
            'report_id' => Report::inRandomOrder()->first()->id,
        ];
    }
}
