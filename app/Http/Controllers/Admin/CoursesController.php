<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use Illuminate\Support\Facades\Log;

class CoursesController extends Controller
{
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
        try {
             $request->validate([
                'kode' => 'required|string|max:255',
                'nama' => 'required|string|max:255',
                'sks' => 'required|integer|min:1|max:10',
                'is_required'=>'required|boolean',
            ]);

            $course = new Course();
            $course->kode = $request->kode;
            $course->nama = $request->nama;
            $course->sks = $request->sks;
            $course->is_required = $request->is_required;
            $course->save();

            return redirect()->back()->with('success', 'Mata Kuliah berhasil ditambahkan');
        } catch (\Exception $e) {
            Log::error('Error saat menyimpan data:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menyimpan data');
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
            $request->validate([
                'kode' => 'required|string|max:255',
                'nama' => 'required|string|max:255',
                'sks' => 'required|integer|min:1|max:10',
                'is_required'=>'required|boolean',
            ]);

            $course = Course::findorFail($id);
            $course->kode = $request->kode;
            $course->nama = $request->nama;
            $course->sks = $request->sks;
            $course->is_required = $request->is_required;
            $course->save();

            return redirect()->back()->with('success', 'Mata Kuliah berhasil diubah');
            
        } catch (\Exception $e) {
            Log::error('Error saat mengubah data:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat mengubah data');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $course = Course::findorFail($id);
        $course->delete();

        return redirect()->back()->with('success', 'Mata Kuliah berhasil dihapus');
    }
}
