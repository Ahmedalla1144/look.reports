<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Movie extends Model
{
    /** @use HasFactory<\Database\Factories\MovieFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = ['name', 'category_id', 'report_id'];

    public function report()
    {
        return $this->belongsTo(Report::class);
    }
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
