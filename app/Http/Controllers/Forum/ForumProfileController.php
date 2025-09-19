<?php

namespace App\Http\Controllers\Forum;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Thread; 
use App\Models\User;
use App\Models\Post;
use Inertia\Inertia;

class ForumProfileController extends Controller
{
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
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = User::find($id);
        $followers = $user->followersCount();
        $following = $user->followingCount();
        
        // Cek status follow jika user sudah login
        $isFollowing = false;
        if (auth()->check()) {
            $isFollowing = auth()->user()->isFollowing($user);
        }

        return inertia('Forum/Profile', [
            'threads' => Thread::with('user', 'posts')->where('user_id', $user->id)->get()->map(function ($thread) {
                $thread->likes_count = $thread->likersCount();
                return $thread;
            }),

            'posts' => Post::with('user', 'thread')->where('user_id', $user->id)->get(),
            'users' => auth()->check() ? auth()->user()->id : null,
            'followers' => $followers,
            'following' => $following,
            'isFollowing' => $isFollowing,
            'profileUser' => $user,
        ]);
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
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function follow(User $user)
    {
        if (auth()->id() === $user->id) {
            return back()->with('error', 'Tidak bisa follow diri sendiri');
        }

        auth()->user()->follow($user);
        return back()->with('success', 'Berhasil follow ' . $user->name);
    }

    public function unfollow(User $user)
    {
        if (auth()->id() === $user->id) {
            return back()->with('error', 'Tidak bisa unfollow diri sendiri');
        }

        auth()->user()->unfollow($user);
        return back()->with('success', 'Berhasil unfollow ' . $user->name);
    }
}
