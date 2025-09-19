<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\BlogTag;
use App\Models\BlogCategory;
use App\Models\Blog;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BlogMahasiswaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categoriesAll = BlogCategory::all();
        // Hanya ambil blog milik user yang sedang login
        $blogs = Blog::with(['tags', 'category', 'user'])
            ->where('user_id', Auth::id())
            ->latest()
            ->paginate(5);   
        $tagsAll = BlogTag::all();

        return Inertia::render('User/BlogMahasiswa', [
            'blogs' => $blogs,
            'categoriesAll' => $categoriesAll,
            'tagsAll' => $tagsAll,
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
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:blog_categories,id',
            'tags' => 'required|array',
            'tags.*' => 'exists:blog_tags,id',
            'thumbnail' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        $blog = new Blog();
        $blog->title = $request->input('title');
        $blog->slug = Str::slug($request->input('title'), '-');
        $blog->category_id = $request->input('category_id');
        $blog->content = $request->input('content');
        $blog->user_id = Auth::id(); // Set user sebagai user yang login
        $blog->status = $request->input('status', 'draft');
        $blog->published_at = $request->input('published_at');

        if ($request->hasFile('thumbnail')) {
            $thumbnailPath = $request->file('thumbnail')->store('blog', 'public');
            $blog->thumbnail = $thumbnailPath;
        }

        $blog->save();

        // Simpan relasi tags
        $blog->tags()->sync($request->input('tags'));

        return redirect()->back()->with('success', 'Blog berhasil ditambahkan!');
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
    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:blog_categories,id',
            'tags' => 'required|array',
            'tags.*' => 'exists:blog_tags,id',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $blog = Blog::where('id', $id)
            ->where('user_id', Auth::id()) // Pastikan hanya bisa edit blog sendiri
            ->firstOrFail();
            
        $blog->title = $request->input('title');
        $blog->slug = Str::slug($request->input('title'), '-');
        $blog->category_id = $request->input('category_id');
        $blog->content = $request->input('content');
        $blog->status = $request->input('status', 'draft');

        if ($request->hasFile('thumbnail')) {
            if ($blog->thumbnail) {
                Storage::disk('public')->delete($blog->thumbnail);
            }
            $thumbnailPath = $request->file('thumbnail')->store('blog', 'public');
            $blog->thumbnail = $thumbnailPath;
        }

        $blog->save();

        // Update relasi tags
        $blog->tags()->sync($request->input('tags'));

        return redirect()->back()->with('success', 'Blog berhasil diupdate!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $blog = Blog::where('id', $id)
            ->where('user_id', Auth::id()) // Pastikan hanya bisa hapus blog sendiri
            ->firstOrFail();

        if (Storage::disk('public')->exists($blog->thumbnail)) {
            Storage::disk('public')->delete($blog->thumbnail);
        }

        $blog->delete();

        return back()->with('success', 'Blog berhasil dihapus!');
    }
}
