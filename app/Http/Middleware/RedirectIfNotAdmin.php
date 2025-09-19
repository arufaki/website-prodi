<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfNotAdmin
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Cek apakah user login dan punya role admin
        if (!auth()->check() || !auth()->user()->hasRole(['superadmin', 'kaprodi', 'sekprodi'])) {
            return redirect('/user/dashboard'); // Mentalin ke dashboard
        }

        return $next($request); // Lanjut kalau admin
    }
}
