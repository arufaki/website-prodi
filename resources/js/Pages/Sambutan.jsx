import { Head, Link } from "@inertiajs/react";
import Parallax from "../Components/Elements/Parallax";
import radius from "/public/assets/images/banner/radius.webp";
import edo from "/public/assets/images/dosen/EdoArribe.jpeg";
import { ChevronRight } from "react-feather";
import ProfileCards from "../Components/Sambutan/ProfileCards";
import BlueBanner from "../Components/Sambutan/BlueBanner";

const Sambutan = () => {
    return (
        <>
            <Head title="Sambutan Kaprodi" />
            <div className="min-h-screen bg-gray-50">
                <Parallax img={radius} title="Sambutan Kepala Program Studi" />
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="flex flex-col md:flex-row">
                            {/* Left column - Photo & Contact */}
                            <div className="md:w-1/3 p-6 md:p-8 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-100">
                                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-md mb-6">
                                    <img
                                        src={edo}
                                        alt="Kaprodi Sistem Informasi"
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <div className="text-center mb-6">
                                    <h3 className="font-bold text-lg text-gray-800">
                                        Edo Arribe, S.Kom, MMSI
                                    </h3>
                                    <p className="text-gray-500 text-sm">
                                        Ketua Program Studi Sistem Informasi
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        Universitas Muhammadiyah Riau
                                    </p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 w-full shadow-sm">
                                    <h4 className="font-semibold text-gray-700 mb-3 text-sm">
                                        Kontak Langsung
                                    </h4>
                                    <div className="text-sm space-y-2 text-gray-600">
                                        <p>Email: edoarribe@umri.ac.id</p>
                                        <p>Telepon: (0761) 123456 ext. 101</p>
                                        <p>
                                            Jam Layanan: Senin-Jumat,
                                            08.00-16.00 WIB
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right column - Message */}
                            <div className="md:w-2/3 p-6 md:p-8">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                                    <span className="bg-blue-100 text-primary px-3 py-1 rounded-full text-xs font-semibold w-fit">
                                        Sambutan
                                    </span>
                                    <span className="text-gray-400 text-xs">
                                        Diperbarui: 15 Mei 2025
                                    </span>
                                </div>

                                <blockquote className="border-l-4 border-blue-400 pl-4 italic text-primary mb-6 text-sm md:text-base">
                                    Mari bergabung dan berkembang bersama kami
                                    dalam menciptakan generasi yang siap
                                    menghadapi era digital!
                                </blockquote>

                                <div className="prose max-w-none text-gray-700">
                                    <h2 className="text-xl font-bold mb-4">
                                        Assalamu'alaikum Wr. Wb.
                                    </h2>
                                    <p className="mb-4">
                                        Selamat datang di Program Studi Sistem
                                        Informasi Fakultas Ilmu Komputer
                                        Universitas Muhammadiyah Riau. Terima
                                        kasih sudah menunjukkan ketertarikan
                                        dengan Program Studi kami.
                                    </p>
                                    <p className="mb-4">
                                        Mulai Tahun Akademik 2020/2021, Program
                                        Studi menjalankan kurikulum terbaru
                                        kami, yakni Kurikulum yang menyesuaikan
                                        dengan progam MBKM. Kurikulum ini
                                        menerapkan sepenuhnya kebijakan Merdeka
                                        Belajar Kampus Merdeka sesuai dengan
                                        Peraturan Menteri Pendidikan dan
                                        Kebudayaan (Permendikbud) Nomor 3 Tahun
                                        2020.
                                    </p>
                                    <p className="mb-4">
                                        Mahasiswa dapat menempuh sejumlah mata
                                        kuliah di luar program studi, baik di
                                        lingkungan UMRI atau bahkan di Perguruan
                                        Tinggi lain, di dalam negeri maupun di
                                        luar negeri. Kurikulum ini merupakan
                                        penyempurnaan dari kurikulum kami
                                        sebelumnya, yakni Kurikulum 2017.
                                    </p>
                                    <p className="mb-4">
                                        Ciri utama Kurikulum 2017 tetap kami
                                        pertahankan di Kurikulum MBKM, yakni
                                        pembelajaran berbasis proyek, integrasi
                                        proyek antar mata kuliah, dan penjaluran
                                        Tugas Akhir di tahun keempat (Jalur
                                        Penelitian, Pengabdian Masyarakat,
                                        Perintisan Bisnis, Magang).
                                    </p>
                                    <p className="mb-4">
                                        Kurikulum kami dirancang untuk ditempuh
                                        mahasiswa dalam waktu 8 semester atau 4
                                        tahun. Meski demikian, mahasiswa dengan
                                        prestasi akademik yang bagus dapat
                                        menyelesaikannya dalam waktu 7 semester
                                        atau 3.5 tahun.
                                    </p>
                                    <p className="mb-4">
                                        Untuk mendukung proses pembelajaran,
                                        tersedia berbagai fasilitas pendukung
                                        yang representatif dan mutakhir, mulai
                                        dari ruang kuliah, laboratorium, working
                                        space, koneksi internet, Kelompok studi,
                                        hingga e-learning.
                                    </p>
                                    <p className="mb-4">
                                        Kami juga mendorong dan mendukung
                                        mahasiswa untuk berkiprah dalam berbagai
                                        kompetisi ilmiah. Beberapa mahasiswa
                                        telah berhasil menorehkan prestasi yang
                                        menjulangkan nama Program Studi.
                                    </p>
                                    <p className="mb-6">
                                        Mari bergabung dan berkembang bersama
                                        kami!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <BlueBanner
                        title="Ingin Mengenal Sistem Informasi UMRI Lebih Jauh?"
                        description="Jelajahi profil lengkap prodi kami untuk mengetahui visi, misi, akreditas, dan pimpinan staff Sistem Informasi UMRI."
                        buttons={[
                            {
                                text: "Visi & Misi",
                                href: "/visi-misi",
                                variant: "primary",
                                icon: true,
                            },
                            {
                                text: "Pimpinan & Staff",
                                href: "/pimpinan-staff",
                                variant: "secondary",
                                icon: false,
                            },
                        ]}
                    />
                    <ProfileCards
                        sectionTitle="Tentang Sistem Informasi UMRI Lainnya"
                        cards={[
                            {
                                title: "Akreditasi",
                                description:
                                    "Akreditasi Program Studi Sistem Informasi UMRI",
                                link: "/akreditasi",
                            },
                            {
                                title: "Visi & Misi",
                                description:
                                    "Tujuan dan arah pengembangan pendidikan Program Studi Sistem Informasi UMRI",
                                link: "/visi-misi",
                            },
                            {
                                title: "Profil Lulusan",
                                description:
                                    "Profil Lulusan Program Studi Sistem Informasi UMRI",
                                link: "/profil-lulusan",
                            },
                        ]}
                    />
                </div>
            </div>
        </>
    );
};

export default Sambutan;
