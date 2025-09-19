<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\RepositoryPractice;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class RepositoryPracticeController extends Controller
{

    public function __construct()
    {
        $this->middleware('permission:acc or reject repository practice')->only(['accept', 'decline']);
        $this->middleware('permission:delete banner')->only(['destroy']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
    public function destroy(string $id)
    {
        $repository = RepositoryPractice::findOrFail($id);
        if ($repository->file_path) {
            Storage::disk('public')->delete($repository->file_path);
        }
        $repository->delete();
        return redirect()->back()->with('success', 'Repository berhasil dihapus');
    }

    public function decline(Request $request, $id)
    {
        try {
            $request->validate([
                'admin_notes' => 'required|string|max:255'
            ]);

            $repository = RepositoryPractice::findOrFail($id);
            
            // Hapus file dari storage
            if ($repository->file_path) {
                Storage::disk('public')->delete($repository->file_path);
            }

            // Update status dan catatan admin
            $repository->update([
                'status' => 'rejected',
                'admin_notes' => $request->admin_notes,
                'approved_at' => now()
            ]);

            return redirect()->back()->with('success', 'Repository berhasil ditolak');
        } catch (\Exception $e) {
            Log::error("Error saat menolak repository practice", [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Gagal menolak repository: ' . $e->getMessage());
        }
    }

    public function accept($id)
    {
        try {
            $repository = RepositoryPractice::findOrFail($id);
            
            // Update status dan waktu persetujuan
            $repository->update([
                'status' => 'accepted',
                'approved_at' => now()
            ]);

            return redirect()->back()->with('success', 'Repository berhasil diterima');
        } catch (\Exception $e) {
            Log::error("Error saat menerima repository practice", [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Gagal menerima repository: ' . $e->getMessage());
        }
    }
}
