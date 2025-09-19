<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VisiMisi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class VisiMisiController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $visiMisi = VisiMisi::all()->groupBy('type');
        
        return inertia('Admin/VisiMisi', [
            'visiMisi' => $visiMisi,
            'auth' => [
                'user' => auth()->user(),
                'permissions' => auth()->user()->getAllPermissions()->pluck('name')->toArray()
            ]
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            // Jika ada bulk_data, berarti submit semua data sekaligus
            if ($request->has('bulk_data')) {
                $request->validate([
                    'bulk_data' => 'required|array',
                    'bulk_data.*.type' => 'required|in:visi,misi,tujuan,sasaran',
                    'bulk_data.*.content' => 'required|string',
                    'bulk_data.*.order' => 'nullable|integer'
                ]);

                $bulkData = $request->bulk_data;
                
                // Hapus semua data lama
                VisiMisi::truncate();
                
                // Insert data baru
                foreach ($bulkData as $item) {
                    VisiMisi::create([
                        'type' => $item['type'],
                        'content' => trim($item['content']),
                        'order' => $item['order'] ?? 1,
                        'visi' => $item['type'] === 'visi' ? trim($item['content']) : null
                    ]);
                }
                
                return redirect()->back()->with('success', 'Data visi misi berhasil diperbarui');
            }
            
            // Untuk single data (jika diperlukan)
            $validated = $request->validate([
                'type' => 'required|in:visi,misi,tujuan,sasaran',
                'content' => 'required|string',
                'order' => 'nullable|integer'
            ]);

            VisiMisi::create([
                'type' => $validated['type'],
                'content' => trim($validated['content']),
                'order' => $validated['order'] ?? 1,
                'visi' => $validated['type'] === 'visi' ? trim($validated['content']) : null
            ]);
            
            return redirect()->back()->with('success', 'Data berhasil ditambahkan');
            
        } catch (\Illuminate\Validation\ValidationException $e) {
            return redirect()->back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            Log::error('Error saat menyimpan visi misi:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'request_data' => $request->all()
            ]);
            
            return redirect()->back()->with('error', 'Terjadi kesalahan: ' . $e->getMessage());
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, VisiMisi $visiMisi)
    {
        $validated = $request->validate([
            'type' => 'required|in:visi,misi,tujuan,sasaran',
            'content' => 'required|string',
            'order' => 'nullable|integer'
        ]);

        $data = [
            'type' => $validated['type'],
            'content' => $validated['content'],
            'order' => $validated['order'] ?? $visiMisi->order,
            'visi' => null
        ];
        
        // Jika type adalah visi, simpan juga di field visi
        if ($validated['type'] === 'visi') {
            $data['visi'] = $validated['content'];
        }

        try {
            $visiMisi->update($data);
            return redirect()->back()->with('success', 'Data visi misi berhasil diupdate');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal mengupdate data: ' . $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(VisiMisi $visiMisi)
    {
        try {
            $visiMisi->delete();
            return redirect()->back()->with('success', 'Data visi misi berhasil dihapus');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal menghapus data: ' . $e->getMessage());
        }
    }

}
