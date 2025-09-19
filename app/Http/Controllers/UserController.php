<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\AccountRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;


class UserController extends Controller
{
    public function updateRoles(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $roles = $request->input('roles', []); // Ambil array role yang dipilih

        // Update roles
        $user->syncRoles($roles); // Sync roles ke database, otomatis tambah/hapus sesuai checkbox

        return response()->json(['message' => 'Roles updated successfully!']);
    }


    public function requestAccount(Request $request)
    {
        try {
           $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            ]);

            $existing = AccountRequest::where('user_id', auth()->id())->first();

            if ($existing) {
                $requestedUser = User::find($existing->requested_user_id);

                return redirect()->back()->with('warning', 'Kamu sudah pernah request akun.');
            }

            $email = $request->email;
            $password = '123123';

            $newUser = User::create([
                'name' => $request->name,
                'email' => $email,
                'password' => Hash::make($password),
            ]);

            $newUser->assignRole(['employer', 'viewer']);  

            AccountRequest::create([
                'user_id' => auth()->id(),
                'requested_user_id' => $newUser->id,
            ]);

            return redirect()->back()->with('success', 'Akun berhasil dibuat.');

        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }
}
