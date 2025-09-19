<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use App\Models\RepositoryPractice;

class UserRepositoryPracticeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $repositoryPractices = RepositoryPractice::where('user_id', auth()->user()->id)->get();
        return inertia('User/UserRepositoryPractice', [
            'repositoryPractices' => $repositoryPractices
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
        Log::info("Data Dikirim :", $request->all());

        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'type' => 'required|string|max:255',
                'file' => 'required|file|mimes:pdf|max:5120',
            ]);

            $repositoryPractice = new RepositoryPractice();
            $repositoryPractice->user_id = auth()->user()->id;
            $repositoryPractice->name = $request->name;
            $repositoryPractice->type = $request->type;
            $repositoryPractice->file_path = $request->file('file')->store('repository_practice', 'public');
            $repositoryPractice->save();

            return redirect()->back()->with('success', 'File berhasil diupload');
        } catch (\Exception $e) {
            Log::error("Error saat upload file repository practice", [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'File gagal diupload: ' . $e->getMessage());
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
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
