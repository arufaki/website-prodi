<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GraduateProfile;
use Illuminate\Http\Request;

class ProfilLulusanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $data = GraduateProfile::orderBy('type')->orderBy('order')->get()->groupBy('type');
        return inertia('Admin/ProfilLulusan', [
            'profiles' => $data,
            'auth' => [
                'user' => auth()->user(),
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
        // dukung bulk submit seperti VisiMisi
        if ($request->has('bulk_data')) {
            $request->validate([
                'bulk_data' => 'required|array',
                'bulk_data.*.type' => 'required|in:profil,kompetensi_prodi,kompetensi_universitas',
                'bulk_data.*.content' => 'required|string',
                'bulk_data.*.order' => 'nullable|integer',
            ]);

            GraduateProfile::truncate();
            foreach ($request->bulk_data as $item) {
                GraduateProfile::create([
                    'type' => $item['type'],
                    'content' => trim($item['content']),
                    'order' => $item['order'] ?? 1,
                ]);
            }
            return back()->with('success', 'Profil Lulusan berhasil diperbarui');
        }

        $validated = $request->validate([
            'type' => 'required|in:profil,kompetensi_prodi,kompetensi_universitas',
            'content' => 'required|string',
            'order' => 'nullable|integer',
        ]);

        GraduateProfile::create($validated);
        return back()->with('success', 'Data berhasil ditambahkan');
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
        $validated = $request->validate([
            'type' => 'required|in:profil,kompetensi_prodi,kompetensi_universitas',
            'content' => 'required|string',
            'order' => 'nullable|integer',
        ]);

        GraduateProfile::findOrFail($id)->update($validated);
        return back()->with('success', 'Data berhasil diupdate');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        GraduateProfile::findOrFail($id)->delete();
        return back()->with('success', 'Data berhasil dihapus');
    }
}
