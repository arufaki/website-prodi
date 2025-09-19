<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Thread;
use App\Models\RepositoryPractice;
use App\Models\KritikSaran;
use App\Models\AnswerDescription;
use App\Models\Structural;
use App\Models\Question;

class AdminController extends Controller
{
    /**
     * Display a listing of the resource.
     */

    public function dashboard()
    {
        // Ambil data untuk chart tracer study Alumni
        $chartTracerStudyAlumni = $this->getTracerStudyChartData('alumni');

        // Ambil data untuk chart tracer study Perusahaan
        $chartTracerStudyEmployer = $this->getTracerStudyChartData('employer');

        return Inertia::render('Admin/Dashboard', [
            'threads' => Thread::where('status', 'pending')->get(),
            'tracerstudies' => AnswerDescription::where(['is_approved' => 0, 'is_declined' => 0])->get(),
            'kp' => RepositoryPractice::where('status', 'pending')->get(),
            'kritikSaran' => KritikSaran::get(),
            'structural' => Structural::get(),
            'chartTracerStudyAlumni' => $chartTracerStudyAlumni,
            'chartTracerStudyEmployer' => $chartTracerStudyEmployer,
        ]);
    }

    private function getTracerStudyChartData(string $respondentType)
    {
        return Question::with([
            'options',
            'answers' => function ($query) {
                $query->whereHas('answerDescription', function ($q) {
                    $q->where('is_approved', true);
                });
            }
        ])
        ->whereIn('input_type', ['radio', 'select']) // Filter hanya untuk input_type 'radio' atau 'select'
        ->whereHas('package', function ($query) use ($respondentType) {
            $query->where('respondent_type', $respondentType); // Filter berdasarkan respondent_type
        })
        ->get()
        ->map(function ($question) {
            $labels = [];
            $data = [];

            foreach ($question->options as $option) {
                $count = $question->answers
                    ->where('answer', $option->option_text)
                    ->count();

                $labels[] = $option->option_text;
                $data[] = $count;
            }

            return [
                'question' => $question->question_text,
                'labels' => $labels,
                'data' => $data,
                'input_type' => $question->input_type, // Menambahkan input_type untuk referensi jika diperlukan
            ];
        });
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
        //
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
}
