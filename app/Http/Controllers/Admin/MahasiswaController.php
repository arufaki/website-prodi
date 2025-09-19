<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Exports\MahasiswaExport;
use App\Imports\MahasiswaImport;
use Maatwebsite\Excel\Facades\Excel;

class MahasiswaController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function __construct()
    {
        $this->middleware('permission:view mahasiswa')->only(['index']);
        $this->middleware('permission:add mahasiswa')->only(['create', 'store']);
        $this->middleware('permission:edit mahasiswa')->only(['edit', 'update']);
        $this->middleware('permission:delete mahasiswa')->only(['destroy']);
        $this->middleware('permission:export mahasiswa')->only(['export']);
        $this->middleware('permission:import mahasiswa')->only(['import']);
    }

    public function index()
    {
        $mahasiswas = \App\Models\Mahasiswa::orderBy('created_at', 'desc')->get();
            
        return inertia('Admin/Mahasiswa', [
            'mahasiswas' => $mahasiswas,
            'auth' => [
                'permissions' => auth()->user()->getAllPermissions()->pluck('name')->toArray()
            ]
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
            'nim' => 'required|string|max:15|unique:mahasiswas,nim',
            'nama' => 'required|string|max:255',
            'tahun_masuk' => 'required|integer|min:2000|max:' . (date('Y') + 5),
            'status' => 'required|in:aktif,lulus,do,dikeluarkan',
        ]);

        \App\Models\Mahasiswa::create([
            'nim' => $request->nim,
            'nama' => $request->nama,
            'tahun_masuk' => $request->tahun_masuk,
            'status' => $request->status,
        ]);

        return redirect()->back()->with('success', 'Data mahasiswa berhasil ditambahkan');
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
    public function update(Request $request, $id)
    {
        $request->validate([
            'nim' => 'required|string|max:15|unique:mahasiswas,nim,' . $id,
            'nama' => 'required|string|max:255',
            'tahun_masuk' => 'required|integer|min:2000|max:' . (date('Y') + 5),
            'status' => 'required|in:aktif,lulus,do,dikeluarkan',
        ]);

        $mahasiswa = \App\Models\Mahasiswa::findOrFail($id);
        
        $mahasiswa->update([
            'nim' => $request->nim,
            'nama' => $request->nama,
            'tahun_masuk' => $request->tahun_masuk,
            'status' => $request->status,
        ]);

        return redirect()->back()->with('success', 'Data mahasiswa berhasil diubah');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $mahasiswa = \App\Models\Mahasiswa::findOrFail($id);
        
        $mahasiswa->delete();

        return redirect()->back()->with('success', 'Data mahasiswa berhasil dihapus');
    }

    /**
     * Export mahasiswa data to Excel
     */
    public function export(Request $request)
    {
        $filters = $request->only(['tahun_masuk', 'status', 'search']);
        
        // Generate filename dengan timestamp
        $filename = 'data-mahasiswa-' . date('Y-m-d-H-i-s') . '.xlsx';

        // Pastikan tidak ada output buffer yang tertinggal agar file tidak korup/HTML
        if (ob_get_length()) {
            @ob_end_clean();
        }

        // Return langsung dengan Excel::download()
        return Excel::download(new MahasiswaExport($filters), $filename);
    }

    /**
     * Import mahasiswa dari file Excel
     */
    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls,csv|max:5120',
        ], [
            'file.required' => 'File wajib diunggah',
            'file.mimes' => 'Format file harus xlsx, xls, atau csv',
            'file.max' => 'Ukuran file maksimal 5MB',
        ]);

        if (ob_get_length()) {
            @ob_end_clean();
        }

        $import = new MahasiswaImport();

        try {
            Excel::import($import, $request->file('file'));
        } catch (\Throwable $e) {
            return redirect()->back()->with('error', 'Gagal mengimpor data: ' . $e->getMessage());
        }

        $summary = $import->getSummary();

        return redirect()->back()->with('success', "Import selesai. Ditambahkan: {$summary['inserted']}, Diperbarui: {$summary['updated']}, Dilewati: {$summary['skipped']}");
    }
}
