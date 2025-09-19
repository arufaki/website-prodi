<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use App\Models\AcademicFile;

class AcademicFileController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:add file akademik')->only(['create', 'store']);
        $this->middleware('permission:edit file akademik')->only(['edit', 'update']);
        $this->middleware('permission:delete file akademik')->only(['destroy']);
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
        Log::info('Data yang dikirim:', $request->all());

        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'file_path' => 'required|file|mimes:pdf,doc,docx,xls,xlsx,jpg,jpeg,png,gif|max:3072',
            ]);

            $file = $request->file('file_path');
            $fileName = $file->getClientOriginalName();
            $filePath = $file->storeAs('academic_files', $fileName, 'public');

            AcademicFile::create([
                'name' => $request->name,
                'file_path' => $filePath,
            ]);

            return redirect()->back()->with('success', 'File berhasil diunggah.');
        } catch (\Exception $e) {
            Log::error('Error uploading file: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Gagal mengunggah file.');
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
        Log::info('Data yang dikirim:', $request->all());

        try {
            // Validasi dasar untuk nama
            $request->validate([
                'name' => 'required|string|max:255',
            ]);

            $academicFile = AcademicFile::findOrFail($id);
            $academicFile->name = $request->input('name');

            // Validasi file hanya jika ada file baru yang diupload
            if ($request->hasFile('file_path')) {
                $request->validate([
                    'file_path' => 'required|file|mimes:pdf,doc,docx,xls,xlsx,jpg,jpeg,png,gif|max:3072',
                ]);

                // Hapus file lama jika ada
                if ($academicFile->file_path) {
                    Storage::disk('public')->delete($academicFile->file_path);
                }

                // Upload file baru
                $file = $request->file('file_path');
                $fileName = $file->getClientOriginalName();
                $filePath = $file->storeAs('academic_files', $fileName, 'public');
                $academicFile->file_path = $filePath;
            }

            $academicFile->save();

            Log::info('Data berhasil diubah:', ['id' => $academicFile->id]);
            return redirect()->back()->with('success', 'File berhasil diubah.');
        } catch (\Exception $e) {
            Log::error('Error saat mengubah data:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Gagal mengubah data: ' . $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $academicFile = AcademicFile::findOrFail($id);
        if ($academicFile->file_path) {
            Storage::disk('public')->delete($academicFile->file_path);
        }
        $academicFile->delete();

        return redirect()->back()->with('success', 'File berhasil dihapus.');
    }
}
