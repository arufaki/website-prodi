<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Inertia\Inertia;
use App\Models\Thread;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Flash message digunakan untuk menampilkan pesan flash di halaman
        Inertia::share([
            'flash' => function () {
                return [
                    'default' => session('default'),
                    'success' => session('success'),
                    'error' => session('error'),
                    'warning' => session('warning'),
                    'info' => session('info'),
                    'title' => session('title'),
                    'description' => session('description'),
                ];
            },
        ]);

        Inertia::share('auth', function () {
            $user = auth()->user();
            return [
                'user' => $user,
                'permissions' => $user ? $user->getPermissionsViaRoles()->pluck('name')->toArray() : [],
            ];
        });

        // Forum data digunakan untuk menampilkan data forum di halaman forum
        Inertia::share('forumData', function () {
            return [
                'user' => auth()->user(),
                'threads' => Thread::with('user', 'posts.user')
                    ->where('status', 'approved')
                    ->get(),
            ];
        });

        Inertia::share('adminData', function () {
            return [
                'user' => auth()->user()
            ];
        });

    }
}
