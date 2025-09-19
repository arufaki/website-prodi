<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Models\Curriculum;
use App\Models\Course;
use App\Models\Semester;
use App\Models\CurriculumCourse;

class CurriculumController extends Controller
{

    public function __construct()
    {
        $this->middleware('permission:view kurikulum')->only(['index', 'show']);
        $this->middleware('permission:add kurikulum')->only(['create', 'store']);
        $this->middleware('permission:edit kurikulum')->only(['edit', 'update']);
        $this->middleware('permission:delete kurikulum')->only(['destroy']);
    }
    
      /**
     * Display a listing of the resource.
     */
    public function index()
    {   
        $curriculums = Curriculum::orderBy('created_at', 'desc')->get();
        $courses = Course::with(['prerequisites.prerequisiteCourse'])->orderBy('created_at', 'desc')->get();
        $semesters = Semester::orderBy('created_at', 'desc')->get();
        
        // Ambil data curriculum courses dengan relasi
        $curriculumCourses = CurriculumCourse::with(['curriculum', 'course', 'semester'])
            ->get()
            ->groupBy('curriculum_id')
            ->map(function ($courses) {
                // Ambil data kurikulum dari relasi
                $curriculum = $courses->first()->curriculum;
                
                return [
                    'id' => $curriculum->id,
                    'nama' => $curriculum->nama,
                    'tahun' => $curriculum->tahun,
                    'is_active' => $curriculum->is_active,
                    'semesters' => $courses->groupBy('semester_id')
                        ->map(function ($semesterCourses) {
                            $semester = $semesterCourses->first()->semester;
                            return [
                                'id' => $semester->id,
                                'nama' => $semester->nama,
                                'courses' => $semesterCourses->map(function ($course) {
                                    return [
                                        'id' => $course->id,
                                        'course' => $course->course,
                                        
                                    ];
                                })
                            ];
                        })
                ];
            });

        return inertia('Admin/Kurikulum', compact('curriculums', 'courses', 'semesters', 'curriculumCourses'));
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
                'nama' => 'required|string|max:255',
                'tahun' => 'required|integer|min:2000|max:2100',
                'is_active' => 'required|boolean',
            ]);

            $curriculum = new Curriculum();
            $curriculum->nama = $request->nama;
            $curriculum->tahun = $request->tahun;
            $curriculum->is_active = $request->is_active;
            $curriculum->save();

            Log::info('Data berhasil disimpan:', ['id' => $curriculum->id]);
            return redirect()->back()->with('success', 'Kurikulum berhasil ditambahkan');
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
        Log::info('Data yang diterima:', $request->all());
        try{
            $request->validate([
                'nama' => 'required|string|max:255',
                'tahun' => 'required|integer|min:2000|max:2100',
                'is_active' => 'required|boolean',
            ]);

            $curriculum = Curriculum::findOrFail($id);
            $curriculum->nama = $request->nama;
            $curriculum->tahun = $request->tahun;
            $curriculum->is_active = $request->is_active;
            $curriculum->save();

            Log::info('Data berhasil diubah:', ['id' => $curriculum->id]);

            return redirect()->back()->with('success', 'Kurikulum berhasil diubah');
        } catch(\Exception $e) {
            Log::error("Error Saat mengubah data", [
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
        $curriculum = Curriculum::findOrFail($id);
        $curriculum->delete();

        return redirect()->back()->with('success', 'Kurikulum berhasil dihapus');
    }
}
