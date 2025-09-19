<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use App\Models\Ormawa;

class OrmawaController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:add ormawa')->only(['create', 'store']);
        $this->middleware('permission:edit ormawa')->only(['edit', 'update']);
        $this->middleware('permission:delete ormawa')->only(['destroy']);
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
        Log::info('Data yang diterima:', $request->all());
        try {
            $request->validate([
                'nama' => 'required',
                'est' => 'required',
                'logo' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
                'visi' => 'required',
                'misi' => 'required',
                'deskripsi' => 'required',
            ]);

            $data = $request->all();
            $data['logo'] = $request->file('logo')->store('ormawa', 'public');
            $ormawa = Ormawa::create($data);

            Log::info('Data berhasil disimpan:', ['id' => $ormawa->id]);
            return redirect()->back()->with('success', 'Ormawa berhasil ditambahkan');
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
        try {
            $rules = [
                'nama' => 'required',
                'est' => 'required',
                'visi' => 'required',
                'misi' => 'required',
                'deskripsi' => 'required',
            ];
            if ($request->hasFile('logo')) {
                $rules['logo'] = 'image|mimes:jpeg,png,jpg,gif,svg|max:2048';
            }
            $request->validate($rules);
            
            $ormawa = Ormawa::findOrFail($id);
            
            $ormawa->nama = $request->input('nama');
            $ormawa->est = $request->input('est');
            $ormawa->visi = $request->input('visi');
            $ormawa->misi = $request->input('misi');
            $ormawa->deskripsi = $request->input('deskripsi');

            if($request->hasFile('logo')) {
                if($ormawa->logo) {
                    Storage::disk('public')->delete($ormawa->logo);
                }
                $logoPath = $request->file('logo')->store('ormawa', 'public');
                $ormawa->logo = $logoPath;
            }

            $ormawa->save();

            Log::info('Data berhasil diubah:', ['id' => $ormawa->id]);
            return redirect()->back()->with('success', 'Ormawa berhasil diubah');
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
        $ormawa = Ormawa::findOrFail($id);
        if ($ormawa->logo) {
            Storage::disk('public')->delete($ormawa->logo);
        }
        $ormawa->delete();

        return redirect()->back()->with('success', 'Ormawa berhasil dihapus');
    }
}
