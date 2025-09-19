<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\QuestionPackage;
use App\Models\Question;
use App\Models\QuestionOption;

class QuestionPackageSeeder extends Seeder
{
    public function run(): void
    {
        $packages = [
            [
                'name' => 'Paket Pertanyaan Alumni 2025',
                'year' => 2025,
                'is_active' => true,
                'respondent_type' => 'alumni',
                'questions' => [
                    [
                        'question_text' => 'Apa pekerjaanmu sekarang?',
                        'input_type' => 'text',
                        'is_required' => true,
                    ],
                    [
                        'question_text' => 'Apakah pekerjaanmu sesuai dengan jurusan?',
                        'input_type' => 'radio',
                        'is_required' => true,
                        'options' => ['Ya', 'Tidak'],
                    ],
                ],
            ],
            [
                'name' => 'Paket Pertanyaan Employer 2025',
                'year' => 2025,
                'is_active' => true,
                'respondent_type' => 'employer',
                'questions' => [
                    [
                        'question_text' => 'Bagaimana kinerja lulusan kami?',
                        'input_type' => 'select',
                        'is_required' => true,
                        'options' => ['Sangat Baik', 'Baik', 'Cukup', 'Kurang'],
                    ],
                    [
                        'question_text' => 'Apakah perusahaan akan merekrut lulusan kami lagi?',
                        'input_type' => 'radio',
                        'is_required' => true,
                        'options' => ['Ya', 'Tidak'],
                    ],
                ],
            ],
        ];

        foreach ($packages as $pkgData) {
            $package = QuestionPackage::create([
                'name' => $pkgData['name'],
                'year' => $pkgData['year'],
                'is_active' => $pkgData['is_active'],
                'respondent_type' => $pkgData['respondent_type'],
            ]);

            foreach ($pkgData['questions'] as $qData) {
                $question = $package->questions()->create([
                    'question_text' => $qData['question_text'],
                    'input_type' => $qData['input_type'],
                    'is_required' => $qData['is_required'],
                ]);

                if (in_array($qData['input_type'], ['select', 'radio']) && isset($qData['options'])) {
                    foreach ($qData['options'] as $optionText) {
                        $question->options()->create([
                            'option_text' => $optionText,
                        ]);
                    }
                }
            }
        }
    }
}
