<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VisiMisiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Data Visi
        \App\Models\VisiMisi::create([
            'visi' => 'Mewujudkan Program Studi Sistem Informasi FASILKOM UMI sebagai lembaga pendidikan tinggi yang bermarwah dan bermartabat, menguasai IPTEK yang sesuai dengan keilmuan dan keterampilan dalam bidang sistem informasi yang berlandaskan kepada Al-Islam dan kemuhammadiyahan.',
            'type' => 'visi',
            'content' => 'Mewujudkan Program Studi Sistem Informasi FASILKOM UMI sebagai lembaga pendidikan tinggi yang bermarwah dan bermartabat, menguasai IPTEK yang sesuai dengan keilmuan dan keterampilan dalam bidang sistem informasi yang berlandaskan kepada Al-Islam dan kemuhammadiyahan.',
            'order' => 1
        ]);

        // Data Misi
        $misiData = [
            'Menciptakan suasana islami dan menerapkan nilai-nilai Islam di lingkungan program studi sistem informasi sehingga dapat mencirikan program studi Sistem Informasi.',
            'Menyelenggarakan pendidikan dalam bidang sistem informasi yang berkualitas dan berstandarkan nasional dan menuju standar internasional dalam upaya menciptakan tenaga-tenaga profesional dalam bidang sistem informasi.',
            'Meningkatkan penelitian dan inovasi dalam bidang teknologi informasi dan sistem informasi sesuai dengan keahlian tenaga pendidik dan kebutuhan masyarakat yang makin maju, sehingga bermanfaat bagi individu, institusi, masyarakat dan negara.',
            'Menyelenggarakan kegiatan pengabdian dan pemberdayaan masyarakat yang mengutamakan implementasi temuan-temuan terbaru di bidang sistem informasi.',
            'Melaksanakan kegiatan kerjasama dengan berbagai instansi untuk mengembangkan dan meningkatkan seluruh program di program studi sistem informasi.'
        ];

        foreach ($misiData as $index => $misi) {
            \App\Models\VisiMisi::create([
                'visi' => null,
                'type' => 'misi',
                'content' => $misi,
                'order' => $index + 1
            ]);
        }

        // Data Tujuan
        $tujuanData = [
            'Menghasilkan lulusan yang memiliki kompetensi di bidang sistem informasi yang berlandaskan nilai-nilai islam dan kemuhammadiyahan.',
            'Menghasilkan lulusan yang mampu mengembangkan dan menerapkan teknologi informasi untuk memecahkan masalah di masyarakat.',
            'Menghasilkan penelitian yang berkualitas dan bermanfaat bagi pengembangan ilmu pengetahuan dan teknologi.',
            'Menghasilkan pengabdian masyarakat yang berkontribusi pada peningkatan kualitas hidup masyarakat.',
            'Menjalin kerjasama dengan berbagai pihak untuk meningkatkan kualitas pendidikan dan pengembangan program studi.'
        ];

        foreach ($tujuanData as $index => $tujuan) {
            \App\Models\VisiMisi::create([
                'visi' => null,
                'type' => 'tujuan',
                'content' => $tujuan,
                'order' => $index + 1
            ]);
        }

        // Data Sasaran
        $sasaranData = [
            'Terwujudnya lulusan yang memiliki kompetensi di bidang sistem informasi yang berlandaskan nilai-nilai islam dan kemuhammadiyahan.',
            'Terwujudnya lulusan yang mampu mengembangkan dan menerapkan teknologi informasi untuk memecahkan masalah di masyarakat.',
            'Terwujudnya penelitian yang berkualitas dan bermanfaat bagi pengembangan ilmu pengetahuan dan teknologi.',
            'Terwujudnya pengabdian masyarakat yang berkontribusi pada peningkatan kualitas hidup masyarakat.',
            'Terwujudnya kerjasama dengan berbagai pihak untuk meningkatkan kualitas pendidikan dan pengembangan program studi.'
        ];

        foreach ($sasaranData as $index => $sasaran) {
            \App\Models\VisiMisi::create([
                'visi' => null,
                'type' => 'sasaran',
                'content' => $sasaran,
                'order' => $index + 1
            ]);
        }
    }
}
