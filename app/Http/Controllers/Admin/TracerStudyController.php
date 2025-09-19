<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Question;
use App\Models\User;
use App\Models\QuestionOption;
use App\Models\QuestionPackage;
use App\Models\AnswerSubmission;
use App\Models\AnswerDescription;
use App\Models\RoleRequest;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;

class TracerStudyController extends Controller
{
    public function __construct()
    {
        $this->middleware('permission:view tracer')->only(['index']);
        $this->middleware('permission:add paket pertanyaan')->only(['create', 'store']);
        $this->middleware('permission:edit paket pertanyaan')->only(['edit', 'update']);
        $this->middleware('permission:delete paket pertanyaan')->only(['destroy']);
        $this->middleware('permission:acc or reject tracer')->only(['approvePackage', 'declinePackage']);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $packages = QuestionPackage::with([
                'questions.options',
                'questions.answers.user',
        ])->get();   

        // Ambil semua answer_descriptions yang belum di-approve dan belum di-decline
        $descriptions = AnswerDescription::with([
            'user.roles',
            'package',
            'answerSubmissions' => function($query) {
                $query->with(['question', 'package']);
            }
        ])
        ->where('is_approved', false)
        ->where('is_declined', false)
        ->get();

        // Format data untuk ditampilkan
        $formattedSubmissions = $descriptions->map(function($description) {
            $user = $description->user;
            $package = $description->package;
            $date = Carbon::parse($description->created_at)->isoFormat('D MMMM YYYY');
            
            // Tentukan status berdasarkan is_approved dan is_declined
            $status = $description->is_approved ? 'Disetujui' : 
                     ($description->is_declined ? 'Ditolak' : 'Menunggu Persetujuan');

            return [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'roles' => $user->roles->pluck('name'),
                ],
                'submission_date' => $date,
                'status' => $status,
                'package_id' => $package->id,
                'answers' => $description->answerSubmissions->map(function($submission) {
                    return [
                        'question' => $submission->question->question_text,
                        'answer' => $submission->answer,
                        'package' => $submission->package->name,
                        'input_type' => $submission->question->input_type,
                    ];
                }),
            ];
        });

        $alumniRequestRole = RoleRequest::where('status', 'pending')->get();

        return inertia('Admin/TracerStudy', [
            'packages' => $packages,
            'formattedSubmissions' => $formattedSubmissions->values()->toArray(),
            'alumniRequestRole' => $alumniRequestRole,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Validasi input untuk question package terlebih dahulu
        // dd($request->all());

        Log::info("Data yang masuk :", $request->all());

        try {
            $validated = $request->validate([
            'package_name' => 'required|string|max:255',
            'package_year' => 'required|integer',
            'is_active' => 'boolean',
            'respondent_type' => 'required|string|in:alumni,employer',
            'questions' => 'required|array',  // Array of questions
            'questions.*.question_text' => 'required|string|max:255',
            'questions.*.input_type' => 'required|string|in:text,textarea,number,select,radio',
            'questions.*.is_required' => 'boolean',
            'questions.*.options' => 'nullable|array',
            'questions.*.options.*' => 'nullable|string|max:255',
        ]);

        // Cek jika user ingin membuat paket yang aktif
        if ($validated['is_active']) {
            // Cari paket lain dengan respondent_type yang sama yang sudah aktif
            $activePackage = QuestionPackage::where('respondent_type', $validated['respondent_type'])
                ->where('is_active', true)
                ->first();

            if ($activePackage) {
                $respondentTypeText = $validated['respondent_type'] == 'alumni' ? 'Alumni' : 'Employer';
                return redirect()->back()->with('error', "Tidak bisa membuat paket aktif. Paket {$respondentTypeText} '{$activePackage->name}' masih aktif. Nonaktifkan paket tersebut terlebih dahulu.");
            }
        }

        // Simpan question package
        $package = new QuestionPackage();
        $package->name = $validated['package_name'];
        $package->year = $validated['package_year'];
        $package->is_active = $validated['is_active'];
        $package->respondent_type = $validated['respondent_type'];
        $package->save();

        // Simpan pertanyaan yang berhubungan dengan package
        foreach ($validated['questions'] as $questionData) {
            $question = new Question();
            $question->package_id = $package->id;
            $question->question_text = $questionData['question_text'];
            $question->input_type = $questionData['input_type'];
            $question->is_required = $questionData['is_required'] ?? false;
            $question->save();

            // Simpan options jika input type adalah select atau radio
            if (in_array($questionData['input_type'], ['select', 'radio'])) {
                foreach ($questionData['options'] as $option) {
                    if ($option) {
                        $question->options()->create(['option_text' => $option]);
                    }
                }
            }
        }

            return redirect()->back()->with('success', 'Paket pertanyaan berhasil disimpan.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Terjadi kesalahan saat menyimpan paket pertanyaan: ' . $e->getMessage());
        }

        
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        Log::info("Data yang masuk :", $request->all());

        try {
            // Ambil data paket yang akan diupdate
            $package = QuestionPackage::findOrFail($id);
            
            // Cek apakah ada perubahan pada pertanyaan
            $hasQuestionChanges = false;
            if ($request->has('questions')) {
                $currentQuestions = $package->questions->pluck('question_text')->toArray();
                $newQuestions = collect($request->questions)->pluck('question_text')->toArray();
                $hasQuestionChanges = !empty(array_diff($currentQuestions, $newQuestions)) || 
                                    !empty(array_diff($newQuestions, $currentQuestions));
            }

            // Jika paket aktif dan ada perubahan pertanyaan, kembalikan error
            if ($package->is_active && $hasQuestionChanges) {
                return redirect()->back()->with('error', 'Paket harus dinonaktifkan terlebih dahulu sebelum mengubah pertanyaan.');
            }

            // Validasi semua data yang dikirim
            $validated = $request->validate([
            'package_name' => 'required|string|max:255',
            'package_year' => 'required|integer',
            'is_active' => 'boolean',
            'respondent_type' => 'required|string|in:alumni,employer',
            'questions' => 'required|array',
            'questions.*.question_text' => 'required|string|max:255',
            'questions.*.input_type' => 'required|string|in:text,textarea,number,select,radio',
            'questions.*.is_required' => 'boolean',
            'questions.*.options' => 'nullable|array',
            'questions.*.options.*' => 'nullable|string|max:255',
            ]);

            // Cek jika user ingin mengaktifkan paket ini
            if ($validated['is_active'] && !$package->is_active) {
                // Cari paket lain dengan respondent_type yang sama yang sudah aktif
                $activePackage = QuestionPackage::where('respondent_type', $validated['respondent_type'])
                    ->where('is_active', true)
                    ->where('id', '!=', $package->id)
                    ->first();

                if ($activePackage) {
                    $respondentTypeText = $validated['respondent_type'] == 'alumni' ? 'Alumni' : 'Employer';
                    return redirect()->back()->with('error', "Tidak bisa mengaktifkan paket ini. Paket {$respondentTypeText} '{$activePackage->name}' masih aktif. Nonaktifkan paket tersebut terlebih dahulu.");
                }
            }

            // Update package
            $package->update([
                'name' => $validated['package_name'],
                'year' => $validated['package_year'],
                'is_active' => $validated['is_active'],
                'respondent_type' => $validated['respondent_type'],
            ]);

            // Update pertanyaan hanya jika ada perubahan dan paket tidak aktif
            if ($hasQuestionChanges && !$validated['is_active']) {
                // Hapus pertanyaan yang sudah tidak ada di request (untuk menjaga sinkronisasi)
                foreach ($package->questions as $oldQuestion) {
                    // Cek apakah pertanyaan sudah ada dalam request, jika tidak, hapus
                    $found = false;
                    foreach ($validated['questions'] as $newQuestion) {
                        if ($oldQuestion->question_text == $newQuestion['question_text']) {
                            $found = true;
                            break;
                        }
                    }
                    if (!$found) {
                        $oldQuestion->options()->delete(); // Hapus opsi dulu
                        $oldQuestion->delete(); // Hapus pertanyaan
                    }
                }

                // Tambahkan atau update pertanyaan baru
                foreach ($validated['questions'] as $qData) {
                    $question = $package->questions()->updateOrCreate(
                        ['question_text' => $qData['question_text']], // Cari atau buat pertanyaan baru
                        [
                            'input_type' => $qData['input_type'],
                            'is_required' => $qData['is_required'] ?? 0,
                        ]
                    );

                    // Jika pertanyaan butuh opsi
                    if (in_array($qData['input_type'], ['select', 'radio']) && isset($qData['options'])) {
                        // Ambil semua opsi lama
                        $oldOptions = $question->options->pluck('option_text')->toArray();
                        $newOptions = $qData['options'];

                        // Hapus opsi yang tidak ada di newOptions
                        $optionsToDelete = array_diff($oldOptions, $newOptions);
                        if (!empty($optionsToDelete)) {
                            $question->options()->whereIn('option_text', $optionsToDelete)->delete();
                        }

                        // Tambah atau update opsi baru
                        foreach ($newOptions as $optText) {
                            if (!empty($optText)) {
                                $question->options()->updateOrCreate(
                                    ['option_text' => $optText]
                                );
                            }
                        }
                    } else {
                        // Jika bukan select/radio, hapus semua opsi lama
                        $question->options()->delete();
                    }
                }
            }

            return redirect()->back()->with('success', 'Paket pertanyaan berhasil diupdate.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Terjadi kesalahan saat mengupdate paket pertanyaan: ' . $e->getMessage());
        }
       
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $question = QuestionPackage::findOrFail($id);
        // Hapus pertanyaan
        $question->delete();

        return back();
    }


    public function approvePackage(Request $request)
    {
        $userId = $request->input('user_id');
        $packageId = $request->input('package_id');

        // Update AnswerDescription
        $description = AnswerDescription::where('user_id', $userId)
            ->where('package_id', $packageId)
            ->where('is_approved', false)
            ->where('is_declined', false)
            ->first();

            $description->update(['is_approved' => true]);

        // if ($description) {
        //     $description->update(['is_approved' => true]);

        //     // Create Answer records
        //     foreach ($description->answerSubmissions as $submission) {
        //         Answer::create([
        //             'user_id'     => $submission->user_id,
        //             'package_id'  => $submission->package_id,
        //             'question_id' => $submission->question_id,
        //             'answer'      => $submission->answer,
        //         ]);
        //     }
        // }

        return back()->with('success', 'Semua jawaban dalam paket ini berhasil disetujui.');
    }

    public function declinePackage(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'package_id' => 'required|exists:question_packages,id',
            'reason' => 'required|string|max:255',
        ]);

        AnswerDescription::where('user_id', $request->user_id)
            ->where('package_id', $request->package_id)
            ->where('is_approved', false)
            ->where('is_declined', false)
            ->update([
                'is_declined' => true,
                'decline_reason' => $request->reason,
            ]);

        return redirect()->back()->with('success', 'Jawaban berhasil ditolak.');
    }

}
