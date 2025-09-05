<?php

namespace App\Http\Controllers;

use App\Http\Requests\DeleteUserRequest;
use App\Http\Requests\RestoreUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = UserResource::collection(User::withTrashed()->get());
        return Inertia::render("Admin/Index", compact('users'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(DeleteUserRequest $deleteUserRequest)
    {
        $user = User::find($deleteUserRequest->userId);
        $user->delete();
        return back()->with('success', "User $user->name was $user->role deleted.");
    }

    public function restore(RestoreUserRequest $request, $id)
    {
        $user = User::withTrashed()->findOrFail($id);
        if (!$user->trashed()) {
            return back()->with('info', 'User is already active.');
        }
        $user->restore();
        return back()->with('success', 'User restored successfully.');
    }

    public function updateRole(Request $request)
    {
        $acting = $request->user();

        $allowedRoles = $acting->role === 'super_admin'
            ? ['user', 'admin', 'super_admin']
            : ['user', 'admin'];
        $request->validate([
            'userId' => 'required|exists:users,id',
            'role' => ['required', Rule::in($allowedRoles)],
        ]);

        $target = User::findOrFail($request['userId']);
        $newRole = $request['role'];

        if ($acting->id === $target->id && $newRole !== $target->role) {
            return back()->with('error', 'You cannot change your own role.');
        }

        if ($target->role === 'super_admin' && $acting->role !== 'super_admin') {
            return back()->with('error', 'Only super admin can modify a super admin.');
        }

        if ($target->role === 'super_admin' && $newRole !== 'super_admin') {
            $otherSupersExist = User::where('role', 'super_admin')
                ->whereKeyNot($target->id)
                ->exists();

            if (!$otherSupersExist) {
                return back()->with('error', 'Cannot demote the last super admin.');
            }
        }

        $target->role = $newRole;
        $target->save();

        return redirect()->back()->with('success', 'User role updated successfully.');
    }
}
