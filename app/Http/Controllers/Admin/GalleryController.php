<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $galeris = Gallery::all();
        return inertia('Admin/Galeri', compact('galeris'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title'    => 'required|string|max:255',
            'category' => 'required|in:foto,video',
            'image'    => 'required|mimes:jpeg,png,jpg,gif,mp4,mov,avi,mkv|max:10240',
        ]);

        $galeri = new Gallery();
        $galeri->title = $request->input('title');
        $galeri->category = $request->input('category');
        $galeri->image = $request->file('image')->store('galeri', 'public');
        $galeri->uploaded_by = 0;

        if ($request->hasFile('image')) {
            $galeri->image = $request->file('image')->store('galeri', 'public');
        }

        $galeri->save();

        return redirect()->back();
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'title'    => 'required|string|max:255',
            'category' => 'required|in:foto,video',
            'image'    => 'nullable|mimes:jpeg,png,jpg,gif,mp4,mov,avi,mkv|max:10240',
            'uploaded_by' => 'required',
        ]);

        $galeri = Gallery::findOrFail($id);

        $galeri->title = $request->input('title');
        $galeri->category = $request->input('category');

        if ($request->hasFile('image')) {
            if ($galeri->image) {
                Storage::disk('public')->delete($galeri->image);
            }
            $galeri->image = $request->file('image')->store('galeri', 'public');
        }

        $galeri->save();

        return redirect()->route('admin.galeri.index')->with('success', 'Galeri berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $galeri = Gallery::findOrFail($id);

        if (Storage::disk('public')->exists($galeri->image)) {
            Storage::disk('public')->delete($galeri->image);
        }

        $galeri->delete();

        return back();
    }
}
