<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\CoursePrerequisites;
use Illuminate\Support\Facades\Log;

class CoursePrerequisitesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Get prerequisites for a specific course
     */
    public function getCoursePrerequisites($courseId)
    {
        try {
            $course = Course::with(['prerequisites.prerequisiteCourse'])->findOrFail($courseId);
            $prerequisites = $course->prerequisites->map(function ($prerequisite) {
                return [
                    'id' => $prerequisite->id,
                    'prerequisite_course' => [
                        'id' => $prerequisite->prerequisiteCourse->id,
                        'kode' => $prerequisite->prerequisiteCourse->kode,
                        'nama' => $prerequisite->prerequisiteCourse->nama,
                        'sks' => $prerequisite->prerequisiteCourse->sks,
                    ]
                ];
            });

            return response()->json([
                'success' => true,
                'prerequisites' => $prerequisites
            ]);
            
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            Log::error('Course tidak ditemukan:', [
                'course_id' => $courseId,
                'message' => $e->getMessage()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Mata kuliah tidak ditemukan'
            ], 404);
            
        } catch (\Exception $e) {
            Log::error('Error saat mengambil data prasyarat:', [
                'course_id' => $courseId,
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data prasyarat'
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $request->validate([
                'course_id' => 'required|exists:courses,id',
                'prerequisite_course_id' => 'required|exists:courses,id|different:course_id',
            ], [
                'course_id.required' => 'Mata kuliah wajib dipilih',
                'course_id.exists' => 'Mata kuliah tidak ditemukan',
                'prerequisite_course_id.required' => 'Mata kuliah prasyarat wajib dipilih',
                'prerequisite_course_id.exists' => 'Mata kuliah prasyarat tidak ditemukan',
                'prerequisite_course_id.different' => 'Mata kuliah tidak boleh menjadi prasyarat untuk dirinya sendiri',
            ]);

            // Cek apakah prasyarat sudah ada
            $exists = CoursePrerequisites::where('course_id', $request->course_id)
                ->where('prerequisite_course_id', $request->prerequisite_course_id)
                ->exists();

            if ($exists) {
                return redirect()->back()->with('warning', 'Prasyarat mata kuliah sudah ada sebelumnya');
            }

            // Cek circular dependency (A -> B -> A)
            if ($this->hasCircularDependency($request->course_id, $request->prerequisite_course_id)) {
                return redirect()->back()->with('error', 'Tidak dapat menambahkan prasyarat karena akan menyebabkan circular dependency');
            }

            CoursePrerequisites::create([
                'course_id' => $request->course_id,
                'prerequisite_course_id' => $request->prerequisite_course_id,
            ]);

            return redirect()->back()->with('success', 'Prasyarat mata kuliah berhasil ditambahkan');

        } catch (\Illuminate\Validation\ValidationException $e) {
            return redirect()->back()
                ->withErrors($e->errors())
                ->withInput()
                ->with('error', 'Data tidak valid, silakan periksa kembali');
                
        } catch (\Exception $e) {
            Log::error('Error saat menyimpan prasyarat:', [
                'course_id' => $request->course_id,
                'prerequisite_course_id' => $request->prerequisite_course_id,
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return redirect()->back()->with('error', 'Gagal menambahkan prasyarat mata kuliah');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $prerequisite = CoursePrerequisites::findOrFail($id);
            $prerequisite->delete();

            return redirect()->back()->with('success', 'Prasyarat mata kuliah berhasil dihapus');
            
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return redirect()->back()->with('error', 'Data prasyarat tidak ditemukan');
            
        } catch (\Exception $e) {
            Log::error('Error saat menghapus prasyarat:', [
                'prerequisite_id' => $id,
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return redirect()->back()->with('error', 'Gagal menghapus prasyarat mata kuliah');
        }
    }

    /**
     * Check for circular dependency
     */
    private function hasCircularDependency($courseId, $prerequisiteCourseId)
    {
        // Cek apakah prerequisiteCourseId memiliki courseId sebagai prasyarat (langsung atau tidak langsung)
        return $this->checkDependencyRecursive($prerequisiteCourseId, $courseId, []);
    }

    /**
     * Recursive function to check circular dependency
     */
    private function checkDependencyRecursive($currentCourseId, $targetCourseId, $visited)
    {
        // Jika sudah dikunjungi, skip untuk menghindari infinite loop
        if (in_array($currentCourseId, $visited)) {
            return false;
        }

        // Tambahkan ke visited
        $visited[] = $currentCourseId;

        // Ambil semua prasyarat dari current course
        $prerequisites = CoursePrerequisites::where('course_id', $currentCourseId)->get();

        foreach ($prerequisites as $prerequisite) {
            // Jika ditemukan target course sebagai prasyarat, berarti ada circular dependency
            if ($prerequisite->prerequisite_course_id == $targetCourseId) {
                return true;
            }

            // Cek secara rekursif
            if ($this->checkDependencyRecursive($prerequisite->prerequisite_course_id, $targetCourseId, $visited)) {
                return true;
            }
        }

        return false;
    }
}