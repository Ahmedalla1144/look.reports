<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Series extends Model
{
    /** @use HasFactory<\Database\Factories\SeriesFactory> */
    use HasFactory;

    protected $fillable = [
        'series_name',
        'season_number',
        'episode_range',
        'category_id',
        'report_id',
    ];


    public function report()
    {
        return $this->belongsTo(Report::class);
    }
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
