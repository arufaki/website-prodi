<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\AnswerDescription;
use App\Models\RepositoryPractice;
use App\Models\Thread;
use App\Models\Post;

class UserDashboardController extends Controller
{
    public function index()
    {
        $tracerStudy = AnswerDescription::where('user_id', auth()->user()->id)->where('is_approved', true)->count();
        $repositoryPractice = RepositoryPractice::where('user_id', auth()->user()->id)->where('status', 'accepted')->count();
        $threads = Thread::where('user_id', auth()->user()->id)->where('status', 'accepted')->count();
        $posts = Post::where('user_id', auth()->user()->id)->count();

        return Inertia::render('User/Dashboard', [
            'user' => Auth::user(),
            'roles' => Auth::user()->getRoleNames(),
            'flash' => [
                'toast_warning' => session('toast_warning'),
            ],
            'tracerStudy' => $tracerStudy,
            'repositoryPractice' => $repositoryPractice,
            'threads' => $threads,
            'posts' => $posts,
        ]);
    }
} 