<?php

namespace App\Imports;

use App\Models\Mahasiswa;
use Illuminate\Support\Facades\Validator;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Illuminate\Support\Collection;

class MahasiswaImport implements ToCollection, WithHeadingRow
{
    protected int $inserted = 0;
    protected int $updated = 0;
    protected int $skipped = 0;

    public function collection(Collection $rows)
    {
        foreach ($rows as $row) {
            // Normalisasi dan ambil nilai
            $nim = trim((string)($row['nim'] ?? ''));
            $nama = trim((string)($row['nama'] ?? ''));
            $tahunMasukRaw = $row['tahun_masuk'] ?? null;

            // Lewati baris kosong
            if ($nim === '' && $nama === '' && ($tahunMasukRaw === null || $tahunMasukRaw === '')) {
                $this->skipped++;
                continue;
            }

            // Beberapa Excel bisa membaca year sebagai float, ambil integer-nya
            $tahunMasuk = is_numeric($tahunMasukRaw) ? (int)$tahunMasukRaw : (int)($tahunMasukRaw ?? 0);

            // Validasi sederhana per baris
            $validator = Validator::make([
                'nim' => $nim,
                'nama' => $nama,
                'tahun_masuk' => $tahunMasuk,
            ], [
                'nim' => 'required|string|max:15',
                'nama' => 'required|string|max:255',
                'tahun_masuk' => 'required|integer|min:2000|max:' . (date('Y') + 5),
            ]);

            if ($validator->fails()) {
                $this->skipped++;
                continue;
            }

            // Upsert berdasarkan NIM
            $existing = Mahasiswa::where('nim', $nim)->first();

            if ($existing) {
                $existing->update([
                    'nama' => $nama,
                    'tahun_masuk' => $tahunMasuk,
                ]);
                $this->updated++;
            } else {
                Mahasiswa::create([
                    'nim' => $nim,
                    'nama' => $nama,
                    'tahun_masuk' => $tahunMasuk,
                    'status' => 'aktif',
                ]);
                $this->inserted++;
            }
        }
    }

    public function getSummary(): array
    {
        return [
            'inserted' => $this->inserted,
            'updated' => $this->updated,
            'skipped' => $this->skipped,
        ];
    }
}


