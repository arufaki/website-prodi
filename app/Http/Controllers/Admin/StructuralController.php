<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\Structural;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class StructuralController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view structural')->only(['index']);
        $this->middleware('permission:add structural')->only(['create', 'store']);
        $this->middleware('permission:edit structural')->only(['edit', 'update']);
        $this->middleware('permission:delete structural')->only(['destroy']);
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $structurals = Structural::all();
        return inertia('Admin/Struktural', compact('structurals'));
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
            'nidn' => 'required',
            'name' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'last_education' => 'required|string|max:255',
            'research_field' => 'required|string|max:255',
            'greeting_message' => 'required|string|max:1000',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        // Simpan gambar
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('struktural', 'public');
        }

        // Simpan data ke database
        $structural = new Structural();
        $structural->nidn = $request->input('nidn');
        $structural->name = $request->input('name');
        $structural->department = $request->input('department');
        $structural->position = $request->input('position');
        $structural->last_education = $request->input('last_education');
        $structural->research_field = $request->input('research_field');
        $structural->greeting_message = $request->input('greeting_message');
        $structural->image = $imagePath;
        $structural->save();

        return redirect()->back()->with('success', 'Data berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(Structural $structural)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Structural $structural)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
       try {
         $request->validate([
            'nidn' => 'required',
            'name' => 'required|string|max:255',
            'department' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'last_education' => 'required|string|max:255',
            'research_field' => 'required|string|max:255',
            'greeting_message' => 'required|string|max:1000',
            'image' => 'nullable|max:2048',
        ]);

        $structural = Structural::findOrFail($id);

        // Update gambar jika ada file baru
        if ($request->hasFile('image')) {
            if ($structural->image) {
                Storage::disk('public')->delete($structural->image);
            }
            $imagePath = $request->file('image')->store('struktural', 'public');
            $structural->image = $imagePath;
        }

        $structural->nidn = $request->input('nidn');
        $structural->name = $request->input('name');
        $structural->department = $request->input('department');
        $structural->position = $request->input('position');
        $structural->last_education = $request->input('last_education');
        $structural->research_field = $request->input('research_field');
        $structural->greeting_message = $request->input('greeting_message');
        $structural->save();

        return redirect()->back()->with('success', 'Data berhasil diubah');
       } catch (\Exception $e) {
        return redirect()->back()->with('error', 'Gagal mengubah data: ' . $e->getMessage());
       }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $structural = Structural::findOrFail($id);

        if (Storage::disk('public')->exists($structural->image)) {
            Storage::disk('public')->delete($structural->image);
        }

        // Hapus data dari database
        $structural->delete();

        return redirect()->back()->with('success', 'Data berhasil dihapus');
    }
}
