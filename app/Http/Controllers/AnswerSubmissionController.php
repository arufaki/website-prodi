<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AnswerSubmission;
use App\Models\Answer;
use App\Models\AnswerDescription;
use Illuminate\Support\Facades\Auth;

class AnswerSubmissionController extends Controller
{
    public function store(Request $request)
    {
        $answers = $request->input('answers');
        
        // Ambil package_id dari jawaban pertama
        $packageId = $answers[0]['package_id'] ?? null;
        
        if ($packageId) {
            // Buat satu AnswerDescription untuk satu paket soal
            $answerDescription = AnswerDescription::create([
                'user_id' => Auth::id(),
                'package_id' => $packageId,
                'question_id' => $answers[0]['question_id'],
                'is_approved' => false,
                'is_declined' => false
            ]);

            // Buat multiple AnswerSubmission untuk setiap jawaban
            foreach ($answers as $item) {
                if (!empty($item['answer'])) {
                    AnswerSubmission::create([
                        'question_id' => $item['question_id'],
                        'package_id' => $item['package_id'],
                        'answer' => $item['answer'],
                        'user_id' => Auth::id(),
                        'answer_description_id' => $answerDescription->id
                    ]);
                }
            }
        }

        return redirect('user/tracerstudy');
    }

    public function approvePackage($userId, $packageId)
    {
        // Ambil semua submission yang belum diapprove dan belum ditolak
        $submissions = AnswerSubmission::where('user_id', $userId)
            ->where('package_id', $packageId)
            ->get();

        // Ambil answer_description_id dari submission pertama
        if ($submissions->isNotEmpty()) {
            $answerDescriptionId = $submissions->first()->answer_description_id;
            
            // Update AnswerDescription terlebih dahulu
            $answerDescription = AnswerDescription::find($answerDescriptionId);
            if ($answerDescription) {
                $answerDescription->update(['is_approved' => true]);
            }
        }

        return back()->with('success', 'Semua jawaban dalam paket ini berhasil disetujui.');
    }

    public function declinePackage(Request $request, $userId, $packageId)
    {
        // Validasi alasan penolakan
        $request->validate([
            'decline_reason' => 'required|string|max:255',
        ]);

        // Ambil semua submission
        $submissions = AnswerSubmission::where('user_id', $userId)
            ->where('package_id', $packageId)
            ->get();

        // Ambil answer_description_id dari submission pertama
        if ($submissions->isNotEmpty()) {
            $answerDescriptionId = $submissions->first()->answer_description_id;
            
            // Update AnswerDescription
            $answerDescription = AnswerDescription::find($answerDescriptionId);
            if ($answerDescription) {
                $answerDescription->update([
                    'is_declined' => true,
                    'decline_reason' => $request->decline_reason
                ]);
            }
        }

        return back()->with('success', 'Semua jawaban dalam paket ini ditolak.');
    }
}
