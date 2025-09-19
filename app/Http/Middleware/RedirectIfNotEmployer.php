<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfNotEmployer
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Cek apakah user login dan punya role alumni
        if (!auth()->check() || !auth()->user()->hasRole('employer')) {
            return redirect('/user/dashboard'); // Mentalin ke dashboard
        }

         // Cek apakah user sudah pernah mengisi form (tabel answer)
        $userId = auth()->id();
        $answered = Answer::where('user_id', $userId)->exists();

        if ($answered) {
            // Jika sudah mengisi form, redirect ke halaman lain
            return redirect('/user/dashboard')->with('toast_warning', 'Kamu sudah mengisi form sebelumnya.');
        }

        return $next($request); // Lanjut kalau admin
    }
}
