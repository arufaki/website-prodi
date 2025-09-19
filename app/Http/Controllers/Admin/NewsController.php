<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class NewsController extends Controller
{

    public function __construct()
    {
        $this->middleware('permission:view berita')->only(['index', 'show']);
        $this->middleware('permission:add berita')->only(['create', 'store']);
        $this->middleware('permission:edit berita')->only(['edit', 'update']);
        $this->middleware('permission:delete berita')->only(['destroy']);
    }


    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $news = News::latest()->paginate(5);
        return inertia('Admin/Berita', [
            'news' => $news,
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

        // dd($request->all());
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'author_id' => 'required',
            'thumbnail' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);


        // Simpan data ke database
        $news = new News();
        $news->title = $request->input('title');
        $news->slug = Str::slug($request->input('title'), '-');
        $news->content = $request->input('content');
        $news->author_id = $request->input('author_id');
        $news->status = 'draft';
        $news->published_at = null;

        if ($request->hasFile('thumbnail')) {
            $thumbnailPath = $request->file('thumbnail')->store('news', 'public');
            $news->thumbnail = $thumbnailPath;
        }

        $news->save();

        return redirect()->back();
    }

    /**
     * Display the specified resource.
     */
    public function show(News $news)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(News $news)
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
                'title' => 'required|string|max:255',
                'content' => 'required',
                'author_id' => 'required',
                'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);

            $news = News::findOrFail($id);

            $news->title = $request->input('title');
            $news->slug = Str::slug($request->input('title'), '-');
            $news->content = $request->input('content');
            $news->author_id = $request->input('author_id');
            $news->status = $request->input('status', $news->status);

            if ($request->hasFile('thumbnail')) {
                // Hapus thumbnail lama jika ada
                if ($news->thumbnail) {
                    Storage::disk('public')->delete($news->thumbnail);
                }
                $thumbnailPath = $request->file('thumbnail')->store('news', 'public');
                $news->thumbnail = $thumbnailPath;
            }

            $news->save();

            return redirect()->back()->with('success', 'Berita berhasil diperbarui');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal memperbarui berita: ' . $e->getMessage());
        }
    }
    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $news = News::findOrFail($id);

        if (Storage::disk('public')->exists($news->thumbnail)) {
            Storage::disk('public')->delete($news->thumbnail);
        }

        $news->delete();

        return back();
    }
}
