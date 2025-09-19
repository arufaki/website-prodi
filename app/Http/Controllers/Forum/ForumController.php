<?php

namespace App\Http\Controllers\Forum;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Models\Thread;
use App\Models\Post;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ForumController extends Controller
{
      public function index() {
        $threads = Thread::with(['user', 'posts.user', 'posts.replies.user', 'likers'])
            ->where('status', 'approved')
            ->get()
            ->map(function ($thread) {
                $thread->likes_count = $thread->likersCount();
                return $thread;
            });

        // Tambahkan stuckThreads hanya jika user sudah login
        $stuckThreads = [];
        if (auth()->check()) {
            $stuckThreads = Thread::with(['user', 'posts.user', 'posts.replies.user'])
                ->where('user_id', auth()->user()->id)
                ->whereIn('status', ['pending', 'declined'])
                ->get();
        }

        return inertia('Forum/Forum', [
            'user' => auth()->user(),
            'threads' => $threads,
            'stuckThreads' => $stuckThreads,
        ]);
    }

    public function show($slug) {
        $thread = Thread::with(['user', 'posts.user', 'posts.replies.user', 'likers'])
            ->where('slug', 'like', '%' . $slug . '%')
            ->where('status', 'approved')
            ->firstOrFail();

        // Tambahkan informasi like hanya jika user sudah login
        if (auth()->check()) {
            $thread->is_liked = auth()->user()->hasLiked($thread);
            $thread->likes_count = $thread->likersCount();
        } else {
            $thread->is_liked = false;
            $thread->likes_count = $thread->likersCount();
        }

        return Inertia::render('Forum/ThreadDetail', [
            'user' => auth()->user(),
            'thread' => $thread,
        ]);
    }

    public function deleteThread($id) {
        $thread = Thread::findOrFail($id);
       
        try {
            if ($thread->image && Storage::disk('public')->exists($thread->image)) {
                Storage::disk('public')->delete($thread->image);
            }

            $thread->delete();

            return redirect()->back()->with('success', 'Thread berhasil dihapus');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }

    }

    public function category($category) {
        $threads = Thread::with(['user', 'posts.user', 'posts.replies.user', 'likers'])
            ->where('category', $category)
            ->where('status', 'approved')
            ->get()
            ->map(function ($thread) {
                $thread->likes_count = $thread->likersCount();
                return $thread;
            });

        return inertia('Forum/Forum', [
            'user' => auth()->user(),
            'threads' => $threads,
            'activeCategory' => $category
        ]);
    }

    public function search($search) {
        $threads = Thread::with(['user', 'posts.user', 'posts.replies.user', 'likers'])
            ->where('title', 'like', '%' . $search . '%')
            ->where('status', 'approved')
            ->get()
            ->map(function ($thread) {
                $thread->likes_count = $thread->likersCount();
                return $thread;
            });

        return inertia('Forum/Forum', [
            'user' => auth()->user(),
            'threads' => $threads,
        ]);
    }

    public function createThread(Request $request) {
        Log::info('Data yang diterima:', $request->all());
        try {
            $rules = [
                'title' => 'required|string|max:255',
                'category' => 'required|string|max:255',
                'content' => 'required|string',
            ];

            // Tambahkan validasi image jika ada file
            if ($request->hasFile('thread_image')) {
                $rules['thread_image'] = 'image|mimes:jpeg,png,jpg,gif,webp|max:2048';
            }

            $request->validate($rules);

            $data = [
                'user_id' => auth()->user()->id,
                'title' => $request->input('title'),
                'slug' => Str::slug($request->input('title')),
                'content' => $request->input('content'),
                'category' => $request->input('category'),
            ];

            // Handle upload gambar jika ada
            if ($request->hasFile('thread_image')) {
                // Simpan gambar ke storage/app/public/forum/thread_image
                $imagePath = $request->file('thread_image')->store('forum/thread_image', 'public');
                $data['image'] = $imagePath;
            }

            $thread = Thread::create($data);

            Log::info('Thread berhasil dibuat:', ['id' => $thread->id]);
            return redirect()->back()->with('success', 'Thread berhasil dibuat');
        } catch (\Exception $e) {
            Log::error('Error saat membuat thread:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat membuat thread');
        }
    }

    public function createComment(Request $request) {
        try {
            $request->validate([
                'thread_id' => 'required|exists:threads,id',
                'content' => 'required|string|max:1000',
                'parent_id' => 'nullable|exists:posts,id',
            ]);

            $post = Post::create([
                'thread_id' => $request->thread_id,
                'user_id' => auth()->user()->id,
                'content' => $request->content,
                'parent_id' => $request->parent_id,
            ]);

            // Load user data dan parent post jika ada
            $post->load(['user', 'parent.user']);

            return redirect()->back()->with('success', 'Komentar berhasil ditambahkan');

        } catch (\Exception $e) {
            Log::error('Error saat membuat komentar:', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menambahkan komentar');
        }
    }

    public function likeThread(Thread $thread)
    {
        // Cek apakah user sudah login
        if (!auth()->check()) {
            return back()->with('error', 'Silakan login terlebih dahulu untuk melakukan like');
        }

        try {
            auth()->user()->like($thread);
            return back()->with('success', 'Thread berhasil di-like');
        } catch (\Exception $e) {
            return back()->with('error', 'Terjadi kesalahan saat melakukan like');
        }
    }

    public function unlikeThread(Thread $thread)
    {
        // Cek apakah user sudah login
        if (!auth()->check()) {
            return back()->with('error', 'Silakan login terlebih dahulu untuk melakukan unlike');
        }

        try {
            auth()->user()->unlike($thread);
            return back()->with('success', 'Thread berhasil di-unlike');
        } catch (\Exception $e) {
            return back()->with('error', 'Terjadi kesalahan saat melakukan unlike');
        }
    }
}
