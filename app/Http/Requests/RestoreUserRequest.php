<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;

class RestoreUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $acting = $this->user();
        $target = User::withTrashed()->findOrFail($this->route('user') ?? $this->route('admin'));
        if (!$acting) return false;
        if ($acting->id === $target->id) return false;
        if ($acting->role === 'admin') return $target->role === 'user';
        if ($acting->role === 'super_admin') return in_array($target->role, ['admin', 'user'], true);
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
            //
        ];
    }
}
