import React, { useState } from "react";
import edo from "/public/assets/images/dosen/edo.jpeg";
import edo2 from "/public/assets/images/others/edo.jpg";
import banner from "/public/assets/images/others/banner-video.jpg";
import { PlayCircle } from "react-feather";
import Modal from "../Elements/Modal";
import { Link } from "@inertiajs/react";

const KataSambutanSection = () => {
    const [isModalOpen, setModalOpen] = useState(false);

    return (
        <section>
            <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 md:py-12 py-6">
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-8">
                    <div className="col-span-1">
                        <h1 className="md:text-4xl text-3xl font-semibold">
                            Kata Sambutan
                        </h1>
                        <div className="flex gap-3 items-center mt-4">
                            <div className="max-w-15">
                                <img
                                    src={edo}
                                    alt="Edo Arribe, S.Kom., MMSI"
                                    className="w-14 h-14 object-cover object-center rounded-full"
                                />
                            </div>
                            <div className="mt-2 mb-2 max-w-full overflow-hidden lg:text-lg">
                                <p className="font-semibold">
                                    Edo Arribe, S.Kom., MMSI
                                </p>
                                <p className="text-gray-500">
                                    Ketua Program Studi Sistem Informasi
                                </p>
                            </div>
                        </div>
                        <div className="mt-4">
                            <p className="overflow-hidden text-justify text-gray-500 line-clamp-[9] lg:text-lg">
                                Assalamu'alaikum Warahmatullahi Wabarakatuh.
                                Selamat datang di Program Studi Informasi
                                Fakultas Ilmu Komputer Universitas Muhammadiyah
                                Riau. Terima kasih sudah menunjukkan
                                ketertarikan dengan Program Studi kami. Mulai
                                Tahun Akademik 2020/2021, Program Studi
                                menjalankan kurikulum terbaru kami, yakni
                                Kurikulum yang menyesuaikan dengan progam MBKM.
                                Kurikulum ini menerapkan sepenuhnya kebijakan
                                Merdeka Belajar Kampus Merdeka sesuai dengan
                                Peraturan Menteri Pendidikan dan Kebudayaan
                                (Permendikbud) Nomor 3 Tahun 2020. Mahasiswa
                                dapat menempuh sejumlah mata kuliah di luar
                                program studi, baik di lingkungan UMRI atau
                                bahkan di Perguruan Tinggi lain, di dalam negeri
                                maupun di luar negeri. Kurikulum ini merupakan
                                penyempurnaan dari kurikulum kami sebelumnya,
                                yakni Kurikulum 2017. Ciri utama Kurikulum 2017
                                tetap kami pertahankan di Kurikulum MBKM, yakni
                                pembelajaran berbasis proyek, integrasi proyek
                                antar mata kuliah, dan penjaluran Tugas Akhir di
                                tahun keempat (Jalur Penelitian, Pengabdian
                                Masyarakat, Perintisan Bisnis, Magang).
                                Kurikulum kami dirancang untuk ditempuh
                                mahasiswa dalam waktu 8 semester atau 4 tahun.
                                Meski demikian, mahasiswa dengan prestasi
                                akademik yang bagus dapat menyelesaikannya dalam
                                waktu 7 semester atau 3.5 tahun. Untuk mendukung
                                proses pembelajaran, tersedia berbagai fasilitas
                                pendukung yang representatif dan mutakhir, mulai
                                dari ruang kuliah, laboratorium, working space,
                                koneksi internet, Kelompok studi, hingga
                                e-learning. Kami juga mendorong dan mendukung
                                mahasiswa untuk berkiprah dalam berbagai
                                kompetisi ilmiah. Beberapa mahasiswa telah
                                berhasil menorehkan prestasi yang menjulangkan
                                nama Program Studi. Mari bergabung dan
                                berkembang bersama kami!
                            </p>
                        </div>
                    </div>

                    <div className="col-span-1 flex gap-6">
                        <div className="flex-1 sm:block hidden">
                            <img
                                src={edo2}
                                alt="foto"
                                className="rounded-2xl w-full object-cover object-center lg:h-[400px]"
                            />
                        </div>

                        <div className="flex-1 flex flex-col justify-between gap-4">
                            <div className="relative lg:h-[273px] sm:h-[250px] w-full overflow-hidden rounded-2xl">
                                <img
                                    src={banner}
                                    alt="This is Information System UMRI"
                                    className="w-full h-full object-cover object-center"
                                />

                                <div className="absolute top-0 left-0 w-full h-full bg-dark/20 flex items-center justify-center">
                                    <button
                                        className="hover:scale-105 cursor-pointer text-white hover:text-secondary transition-all duration-150"
                                        onClick={() => setModalOpen(true)}
                                    >
                                        <PlayCircle className="h-12 w-12" />
                                    </button>
                                </div>
                            </div>
                            <Link
                                href={"/sambutan"}
                                className="inline-block py-2 px-7 border-2 sm:text-base text-sm border-dark text-dark rounded-full text-center hover:bg-dark hover:text-white transition duration-300"
                            >
                                Lihat Selengkapnya
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <Modal
                isModalOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                modalStyle="max-w-3xl h-fit"
            >
                <iframe
                    className="w-full h-[30rem] rounded-lg"
                    src="https://www.youtube.com/embed/keElYv0oqn0?si=AtDWrQzNxu-yjRE4"
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                ></iframe>
            </Modal>
        </section>
    );
};

export default KataSambutanSection;
