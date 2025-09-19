<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\AnswerSubmission;
use App\Models\AnswerDescription;
use App\Models\RoleRequest;
use App\Models\AccountRequest;
use App\Models\Mahasiswa;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class UserTracerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Ambil semua AnswerDescription untuk user yang login dengan relasi lengkap
        $answerDescriptions = AnswerDescription::with([
            'user.roles', 
            'package', 
            'answerSubmissions' => function($query) {
                $query->with('question')
                      ->orderBy('created_at', 'desc');
            }
        ])
        ->where('user_id', auth()->id())
        ->orderBy('created_at', 'desc')
        ->get();

        $alumniRequestRole = RoleRequest::where('user_id', auth()->id())->first();

        $accountRequest = AccountRequest::with('requested')->where('user_id', auth()->id())->first();

        return inertia("User/TracerStudy", [
            'answerDescriptions' => $answerDescriptions,
            'flash' => [
                'toast_warning' => session('toast_warning'),
            ],
            'alumniRequestRole' => $alumniRequestRole,
            'accountRequest' => $accountRequest,
        ]);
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
        $request->validate([
            'nim' => 'required|string|max:20',
        ]);

        try {
            $nim = $request->nim;

            // Cari data mahasiswa berdasarkan NIM
            $mahasiswa = Mahasiswa::where('nim', $nim)->first();

            if (!$mahasiswa) {
                return redirect()->back()->with('toast_warning', 'NIM tidak ditemukan pada database mahasiswa.');
            }

            if (strtolower($mahasiswa->status) !== 'lulus') {
                return redirect()->back()->with('toast_warning', 'Status mahasiswa belum lulus. Role alumni belum dapat diberikan.');
            }

            $user = auth()->user();

            if ($user->hasRole('alumni')) {
                return redirect()->back()->with('toast_warning', 'Anda sudah memiliki role alumni.');
            }

            // Assign role alumni ke user
            $user->assignRole('alumni');

            // Sinkronkan nama user dengan nama pada tabel mahasiswa
            if (!empty($mahasiswa->nama) && $user->name !== $mahasiswa->nama) {
                $user->name = $mahasiswa->nama;
                $user->save();
            }

            Log::info('Role alumni assigned via NIM verification', [
                'user_id' => $user->id,
                'nim' => $nim,
                'synced_name' => $mahasiswa->nama ?? null,
            ]);

            return redirect()->back()->with('toast_warning', 'Verifikasi berhasil. Role alumni telah diberikan.');
        } catch (\Exception $e) {
            Log::error('Error verifying NIM for alumni role: ' . $e->getMessage(), [
                'user_id' => auth()->id(),
                'request_data' => $request->all(),
                'trace' => $e->getTraceAsString()
            ]);

            return redirect()->back()->with('toast_warning', 'Terjadi kesalahan saat verifikasi NIM. Silakan coba lagi.');
        }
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
        try {
            // Validasi input
            $request->validate([
                'status' => 'required|in:approved,rejected',
                'rejection_reason' => 'required_if:status,rejected|nullable|string|max:500'
            ]);

            // Cari role request
            $roleRequest = RoleRequest::findOrFail($id);

            // Pastikan role request masih pending
            if ($roleRequest->status !== 'pending') {
                return redirect()->back()->with('error', 'Request role ini sudah diproses sebelumnya.');
            }

            // Update status role request
            $updateData = [
                'status' => $request->status,
            ];

            if ($request->status === 'rejected') {
                $updateData['rejection_reason'] = $request->rejection_reason;
            } else {
                $updateData['rejection_reason'] = null; // Clear rejection reason jika approved
            }

            $roleRequest->update($updateData);

            // Jika approved, berikan role alumni kepada user
            if ($request->status === 'approved') {
                $user = $roleRequest->user;
                if ($user && !$user->hasRole('alumni')) {
                    $user->assignRole('alumni');
                    
                    Log::info('Role alumni assigned to user', [
                        'user_id' => $user->id,
                        'role_request_id' => $roleRequest->id
                    ]);
                }
                
                return redirect()->back()->with('success', 'Request role alumni berhasil disetujui dan role telah diberikan kepada user.');
            } else {
                return redirect()->back()->with('success', 'Request role alumni berhasil ditolak.');
            }

        } catch (\Exception $e) {
            Log::error('Error updating role request: ' . $e->getMessage(), [
                'request_id' => $id,
                'request_data' => $request->all(),
                'trace' => $e->getTraceAsString()
            ]);

            return redirect()->back()->with('error', 'Terjadi kesalahan saat memproses request role.');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {

    }
}
