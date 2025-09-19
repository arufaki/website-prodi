<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Ormawa;
use App\Models\AcademicFile;
use App\Models\RepositoryPractice;
class RuangMahasiswaController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view ruang mahasiswa')->only(['index']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $ormawas = Ormawa::latest()->paginate(5);
        $academicFiles = AcademicFile::latest()->paginate(5);
        $acceptedRepository = RepositoryPractice::with('user')->where('status', 'accepted')->latest()->paginate(5);
        $pendingRequests = RepositoryPractice::with('user')->where('status', 'pending')->get();
        return inertia('Admin/RuangMahasiswa', [
            'ormawas' => $ormawas,
            'academicFiles' => $academicFiles,
            'acceptedRepository' => $acceptedRepository,
            'pendingRequests' => $pendingRequests,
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
        //
    }
}
