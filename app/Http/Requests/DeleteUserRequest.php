<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class DeleteUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $auth_user = Auth::user();
        $delete_user = User::find(request()->userId);
        if ($auth_user->id === $delete_user->id) return false;
        if ($auth_user->role === 'admin') {
            return $delete_user->role === 'user';
        }
        if ($auth_user === 'super_admin') {
            return in_array($delete_user->role, ['user', 'admin'], true);
        }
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
            'userId' => ['required', 'integer', 'exists:users,id'],
        ];
    }
}
