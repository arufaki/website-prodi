<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\CurriculumCourse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class CurriculumCourseController extends Controller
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
        Log::info('Data yang diterima:', $request->all());
        
        try {
            $request->validate([
                'data' => 'required|array',
                'data.*.curriculum_id' => 'required|exists:curriculums,id',
                'data.*.semester_id' => 'required|exists:semesters,id',
                'data.*.course_id' => 'required|exists:courses,id',
            ]);

            $data = $request->input('data');
            DB::beginTransaction();
            
            foreach ($data as $item) {
                CurriculumCourse::updateOrCreate(
                    [
                        'curriculum_id' => $item['curriculum_id'],
                        'semester_id' => $item['semester_id'],
                        'course_id' => $item['course_id'],
                    ],
                    [] // Tidak ada field lain yang perlu diupdate
                );
            }
            
            DB::commit();
            Log::info('Data berhasil disimpan:', ['data' => $data]);
            return redirect()->back()->with('success', 'Mata kuliah berhasil ditambahkan ke kurikulum');
        } catch (\Exception $e) {
            DB::rollBack();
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
        Log::info('Data yang diterima untuk update:', $request->all());
        
        try {
            $request->validate([
                'data' => 'required|array',
                'data.*.curriculum_id' => 'required|exists:curriculums,id',
                'data.*.semester_id' => 'required|exists:semesters,id',
                'data.*.course_id' => 'required|exists:courses,id',
            ]);

            $data = $request->input('data');
            DB::beginTransaction();
            
            // Hapus semua data lama untuk kurikulum ini
            CurriculumCourse::where('curriculum_id', $id)->delete();
            
            // Insert data baru
            foreach ($data as $item) {
                CurriculumCourse::create([
                    'curriculum_id' => $item['curriculum_id'],
                    'semester_id' => $item['semester_id'],
                    'course_id' => $item['course_id'],
                ]);
            }
            
            DB::commit();
            Log::info('Data berhasil diupdate:', ['curriculum_id' => $id]);
            return redirect()->back()->with('success', 'Mata kuliah berhasil diupdate di kurikulum');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error saat mengupdate data:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat mengupdate data');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Log::info('Menghapus kurikulum dengan ID:', ['id' => $id]);
        
        try {
            DB::beginTransaction();
            
            // Hapus semua data curriculum_courses yang terkait
            CurriculumCourse::where('curriculum_id', $id)->delete();
            
            DB::commit();
            Log::info('Data berhasil dihapus:', ['curriculum_id' => $id]);
            return redirect()->back()->with('success', 'Kurikulum berhasil dihapus');
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error saat menghapus data:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menghapus data');
        }
    }
}
