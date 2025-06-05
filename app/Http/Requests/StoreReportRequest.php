<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreReportRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "newReport" => ["required", "boolean"],
            "type" => ["required", "string", Rule::in(['movie', 'series'])],
            "movieName" => ["nullable", "string"],
            "seriesName" => ["nullable", "string"],
            'seasons' => ['array', 'required_if:type,series'],
            "categoryName" => ["required", "string"],
        ];
    }
}
