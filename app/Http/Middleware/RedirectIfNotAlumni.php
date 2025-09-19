<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\AnswerDescription;
use App\Models\QuestionPackage;
use Symfony\Component\HttpFoundation\Response;

class RedirectIfNotAlumni
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // dd('masuk middleware');
        // Cek apakah user login dan punya role alumni/employer
        if (!auth()->check() || !auth()->user()->hasRole(['alumni', 'employer'])) {
            return redirect('/user/dashboard');
        }

        $userId = auth()->id();
        $user = auth()->user();
        // Deteksi role alumni/employer saja
        if ($user->hasRole('alumni')) {
            $userRole = 'alumni';
        } elseif ($user->hasRole('employer')) {
            $userRole = 'employer';
        } else {
            return redirect('/user/dashboard')->with('toast_warning', 'Akses hanya untuk alumni atau employer.');
        }

        // Cari paket aktif untuk role user saat ini
        $activePackage = QuestionPackage::where('is_active', true)
            ->where('respondent_type', $userRole)
            ->first();

        if (!$activePackage) {
            return redirect('/user/tracerstudy')->with('toast_warning', 'Tidak ada paket pertanyaan aktif saat ini.');
        }

        // Cek apakah user sudah pernah mengisi paket aktif ini dan cek berdasarkan id terakhir
        $existingSubmission = AnswerDescription::where('user_id', $userId)
            ->where('package_id', $activePackage->id)
            ->orderByDesc('id')
            ->first();

        if ($existingSubmission) {
            // Jika sudah ada submission untuk paket aktif ini
            if ($existingSubmission->is_approved) {
                // Jika sudah disetujui, tidak bisa mengisi lagi
                return redirect('/user/tracerstudy')->with('toast_warning', 'Kamu sudah mengisi dan jawabanmu telah disetujui.');
            } elseif ($existingSubmission->is_declined) {
                // Jika ditolak, bisa mengisi ulang
                return $next($request);
            } else {
                // Jika masih menunggu persetujuan
                return redirect('/user/tracerstudy')->with('toast_warning', 'Jawabanmu masih menunggu persetujuan.');
            }
        }

        // Jika belum pernah mengisi paket aktif ini, boleh lanjut
        return $next($request);
    }
}
