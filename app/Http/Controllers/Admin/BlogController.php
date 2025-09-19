<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;

use App\Models\BlogTag;
use App\Models\BlogCategory;
use App\Models\Blog;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BlogController extends Controller
{

    public function __construct()
    {
        $this->middleware('permission:view blog')->only(['index', 'show']);
        $this->middleware('permission:add blog')->only(['create', 'store']);
        $this->middleware('permission:edit blog')->only(['edit', 'update']);
        $this->middleware('permission:delete blog')->only(['destroy']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = BlogCategory::latest()->paginate(5);
        $categoriesAll = BlogCategory::all();
        $blogs = Blog::with(['user', 'tags', 'category'])->latest()->paginate(5);   
        $tags = BlogTag::latest()->paginate(5);
        $tagsAll = BlogTag::all();

        return inertia('Admin/Blog', [
            'blogs' => $blogs,
            'categories' => $categories,
            'tags' => $tags,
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
        // dd($request->all());
        
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:blog_categories,id',
            'tags' => 'required|array',
            'tags.*' => 'exists:blog_tags,id',
            'user_id' => 'required',
            'thumbnail' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        $blog = new Blog();
        $blog->title = $request->input('title');
        $blog->slug = Str::slug($request->input('title'), '-');
        $blog->category_id = $request->input('category_id');
        $blog->content = $request->input('content');
        $blog->user_id = $request->input('user_id');
        $blog->status = $request->input('status', 'published');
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
    public function show(Blog $blog)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Blog $blog)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        \Log::info('Data update yang diterima:', $request->all());
        
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:blog_categories,id',
            'tags' => 'required|array',
            'tags.*' => 'exists:blog_tags,id',
            'user_id' => 'required',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $blog = Blog::findOrFail($id);
        $blog->title = $request->input('title');
        $blog->slug = Str::slug($request->input('title'), '-');
        $blog->category_id = $request->input('category_id');
        $blog->content = $request->input('content');
        $blog->user_id = $request->input('user_id');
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
        $blog = blog::findOrFail($id);

        if (Storage::disk('public')->exists($blog->thumbnail)) {
            Storage::disk('public')->delete($blog->thumbnail);
        }

        $blog->delete();

        return back();
    }
}
