<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use Spatie\Permission\Models\Role;


class SocialiteController extends Controller
{
    public function redirect($provider)
    {
        if (request()->has('redirect')) {
            session(['redirect_after_login' => request('redirect')]);
        }

    return Socialite::driver($provider)->redirect();
    }

    public function callback($provider)
    {
        $socialUser = Socialite::driver($provider)->stateless()->user();

        $user = User::firstOrCreate(
            ['email' => $socialUser->getEmail()],
            [
                'name' => $socialUser->getName() ?? $socialUser->getNickname(),
                'password' => bcrypt(str()->random(24)),
                'email_verified_at' => now(),
            ]
        );

         // Assign role default 'viewer' setelah user baru terdaftar
        $user->assignRole('viewer');

        Auth::login($user, true);

        // Ambil redirect dari session kalau ada, kalo gak fallback ke /dashboard
        $redirectTo = session()->pull('redirect_after_login', '/user/dashboard');

        if (!$redirectTo || $redirectTo === '/login') {
        $redirectTo = '/user/dashboard';
    }
        return redirect($redirectTo);
    }
}
