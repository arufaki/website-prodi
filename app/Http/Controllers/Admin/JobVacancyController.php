<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\JobVacancy;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class JobVacancyController extends Controller
{

    public function __construct()
    {
        $this->middleware('permission:view loker')->only(['index']);
        $this->middleware('permission:add loker')->only(['create', 'store']);
        $this->middleware('permission:edit loker')->only(['edit', 'update']);
        $this->middleware('permission:delete loker')->only(['destroy']);
    }
    
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $jobVacancies = JobVacancy::orderBy('posted_at', 'desc')->get();
        return Inertia::render('Admin/LokerSI', compact('jobVacancies'));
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
                'title' => 'required|string|max:255',
                'location' => 'required|string|max:255',
                'work_location' => 'required|string|max:255',
                'employment_type' => 'required|string|max:255',
                'category' => 'required|string|max:255',
                'link' => 'required|string|max:255',
                'company' => 'required|string|max:255',
                'description' => 'required|string',      
            ]);

            $jobVacancy = JobVacancy::create([
                'title' => $request->title,
                'location' => $request->location,
                'work_location' => $request->work_location,
                'employment_type' => $request->employment_type,
                'category' => $request->category,
                'link' => $request->link,
                'company' => $request->company,
                'posted_at' => now(),
                'description' => $request->description,
            ]);

           return redirect()->back()->with('success', 'Loker berhasil ditambahkan');
        } catch (\Exception $e) {
            Log::error('Error creating job vacancy: ', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            return redirect()->back()->with('error', 'Gagal menambahkan loker');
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
            $request->validate([
                'title' => 'required|string|max:255',
                'location' => 'required|string|max:255',
                'work_location' => 'required|string|max:255',
                'employment_type' => 'required|string|max:255',
                'category' => 'required|string|max:255',
                'link' => 'required|string|max:255',
                'company' => 'required|string|max:255',
                'description' => 'required|string',
            ]);

            $jobVacancy = JobVacancy::findOrFail($id);
           
            $jobVacancy->title = $request->title;
            $jobVacancy->location = $request->location;
            $jobVacancy->work_location = $request->work_location;
            $jobVacancy->employment_type = $request->employment_type;
            $jobVacancy->category = $request->category;
            $jobVacancy->link = $request->link;
            $jobVacancy->company = $request->company;
            $jobVacancy->description = $request->description;

            $jobVacancy->save();

            Log::info('Data berhasil diubah:', ['id' => $jobVacancy->id]);
            return redirect()->back()->with('success', 'Loker berhasil diubah');
        } catch (\Exception $e) {
            Log::error('Error updating job vacancy: ', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            return redirect()->back()->with('error', 'Gagal mengubah loker');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $jobVacancy = JobVacancy::findOrFail($id);
            $jobVacancy->delete();
            return redirect()->back()->with('success', 'Loker berhasil dihapus');
        } catch (\Exception $e) {
            Log::error('Error deleting job vacancy: ', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            return redirect()->back()->with('error', 'Gagal menghapus loker');
        }
    }
}
