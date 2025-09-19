<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AlumniOnly
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Cek apakah user login
        if (!auth()->check()) {
            return redirect('/login')->with('toast_warning', 'Silakan login terlebih dahulu.');
        }

        // Tetap lanjutkan request, tapi biarkan controller/page yang menangani logic berdasarkan role
        return $next($request);
    }
}
