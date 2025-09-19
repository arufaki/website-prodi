<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mahasiswa extends Model
{
    protected $fillable = [
        'nim',
        'nama',
        'tahun_masuk',
        'status'
    ];

    protected $casts = [
        'tahun_masuk' => 'integer',
    ];

    /**
     * Scope untuk filter berdasarkan status
     */
    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Scope untuk filter berdasarkan tahun masuk
     */
    public function scopeByTahunMasuk($query, $tahun)
    {
        return $query->where('tahun_masuk', $tahun);
    }

    /**
     * Accessor untuk mendapatkan angkatan berdasarkan tahun masuk
     */
    public function getAngkatanAttribute()
    {
        return $this->tahun_masuk;
    }

    /**
     * Accessor untuk status dengan format yang rapi
     */
    public function getStatusLabelAttribute()
    {
        return match($this->status) {
            'aktif' => 'Aktif',
            'lulus' => 'Lulus',
            'do' => 'Drop Out (DO)',
            'dikeluarkan' => 'Dikeluarkan',
            default => $this->status
        };
    }
}
