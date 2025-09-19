<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Answer;
use App\Models\Question;
use Illuminate\Support\Facades\Auth;

class TracerStudyAnswerController extends Controller
{

    // public function form()
    // {
    //         $userId = Auth::id();
            
    //         // Cek apakah user udah pernah isi
    //         // Jika sudah, redirect ke halaman dashboard dengan pesan
    //         $hasSubmitted = Answer::where('user_id', $userId)->exists();
    //         abort(500, 'HAS SUBMITTED: ' . json_encode($hasSubmitted));


    //         if ($hasSubmitted) {
    //           return redirect('/dashboard')->with('toast_warning', 'Kamu sudah mengisi form tracer study!');
    //         }

    //         $questions = Question::with('options')->get();

    //         return inertia('TracerStudy/TracerForm', [1
    //             'questions' => $questions,
    //         ]);
    // }


    public function submit(Request $request)
    {
        $answers = $request->input('answers');

        foreach ($answers as $item) {
            if (!empty($item['answer'])) {
                Answer::create([
                    'question_id' => $item['question_id'],
                    'package_id' => $item['package_id'],
                    'answer'     => $item['answer'], // sesuaikan dengan nama kolom
                    'user_id'    => Auth::id(),
                ]);
            }
        }

        return redirect()->back()->with('success', 'Jawaban berhasil disimpan.');
    }

}