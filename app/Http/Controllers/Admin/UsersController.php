<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Spatie\Permission\Models\Role;

class UsersController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view user list')->only(['index']);
        $this->middleware('permission:edit role to user')->only(['update']);
        $this->middleware('permission:delete user')->only(['destroy']);
    }

    public function index()
    {
        $users = User::with('roles')->get();
        $roles = Role::all(); // ambil semua role yang tersedia

        return inertia('Admin/User', [
            'users' => $users,
            'roles' => $roles
        ]);
    }

    public function update(Request $request, $id)
    {
        // dd($request->all());

        $request->validate([
            'roles' => 'array',
            'roles.*' => 'exists:roles,name',
        ]);

        $user = User::findOrFail($id);
        $user->syncRoles($request->roles); // assign ulang semua role

        return back()->with('message', 'Role berhasil diperbarui.');
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return back()->with('message', 'User berhasil dihapus.');
    }
}
