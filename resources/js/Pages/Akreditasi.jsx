import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import Modal from "../Components/Elements/Modal";
import radius from "/public/assets/images/banner/radius.webp";
import Parallax from "../Components/Elements/Parallax";
import { Award, Star, FileText, CheckCircle } from "react-feather";
import BlueBanner from "../Components/Sambutan/BlueBanner";
import ProfileCards from "../Components/Sambutan/ProfileCards";

const Akreditasi = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <Head title="Akreditasi" />
            <div className="min-h-screen bg-gray-50">
                {/* Parallax Header */}
                <Parallax
                    img={radius}
                    title="AKREDITASI"
                    subtitle="PROGRAM STUDI SISTEM INFORMASI"
                />

                {/* Content Section */}
                <div className="relative bg-gray-50 -mt-32">
                    <div className="container mx-auto px-4 py-16">
                        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center">
                            {/* Kiri: Badge & Status */}
                            <div className="w-full md:w-1/3 flex flex-col items-center bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 text-white shadow-md">
                                <div className="bg-white rounded-full p-4 mb-4 shadow flex items-center justify-center">
                                    <Award className="w-12 h-12 text-blue-500" />
                                </div>
                                <div className="flex gap-1 mb-2">
                                    {[...Array(4)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-6 h-6 text-yellow-400 fill-yellow-400"
                                            fill="yellow"
                                        />
                                    ))}
                                </div>
                                <div className="text-2xl font-bold mb-1">
                                    Akreditasi B
                                </div>
                                <div className="text-sm opacity-90">
                                    Badan Akreditasi Nasional Perguruan Tinggi
                                </div>
                            </div>

                            {/* Kanan: Detail Akreditasi */}
                            <div className="w-full md:w-2/3">
                                <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                                    Akreditasi
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                                    Status Akreditasi Program Studi Sistem
                                    Informasi
                                </h2>
                                <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-5">
                                    Program Studi Sistem Informasi UMRI telah
                                    mendapatkan akreditasi <b>B (Baik)</b> dari
                                    Badan Akreditasi Nasional Perguruan Tinggi
                                    (BAN-PT). Akreditasi ini merupakan pengakuan
                                    formal yang diberikan oleh BAN-PT sebagai
                                    hasil penilaian terhadap kelayakan program
                                    dan satuan pendidikan berdasarkan kriteria
                                    yang telah ditetapkan.
                                </p>
                                <div className="flex flex-wrap gap-6 mb-6">
                                    <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                                        <FileText className="w-5 h-5 text-blue-500" />
                                        <div>
                                            <div className="text-xs text-gray-500">
                                                Nomor SK
                                            </div>
                                            <div className="font-semibold text-gray-800">
                                                2787/SK/BAN-PT/Akred/S/XI/2016
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-blue-500" />
                                        <div>
                                            <div className="text-xs text-gray-500">
                                                Masa Berlaku
                                            </div>
                                            <div className="font-semibold text-gray-800">
                                                2016 - 2021
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="inline-block px-8 py-3 rounded-lg bg-blue-700 text-white font-semibold shadow-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 hover:scale-105 cursor-pointer"
                                >
                                    Lihat Sertifikat
                                </button>
                            </div>
                        </div>

                        {/* Section Testimoni */}
                        <section className=" rounded-2xl py-12 px-2 mb-12 mt-12">
                            <div className="max-w-5xl mx-auto text-center mb-10">
                                <div className="text-blue-600 font-semibold mb-2">
                                    Testimoni
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                                    Apa Kata Mereka
                                </h2>
                                <div className="text-gray-600 text-base md:text-lg">
                                    Pendapat dari asesor dan pemangku
                                    kepentingan tentang akreditasi Program Studi
                                    Sistem Informasi UMRI
                                </div>
                            </div>
                            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Testimoni 1 */}
                                <div className="bg-white rounded-xl shadow p-6 flex flex-row md:flex-row gap-4 items-start">
                                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-gray-400 text-2xl font-bold">
                                        {/* Placeholder foto */}
                                        <span>•</span>
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-800">
                                            Prof. T. Basaruddin
                                        </div>
                                        <a
                                            href="#"
                                            className="text-blue-600 text-sm font-medium hover:underline"
                                        >
                                            Direktur Dewan Eksekutif
                                        </a>
                                        <div className="mt-3 italic text-gray-600">
                                            "Program Studi Sistem Informasi UMRI
                                            menunjukkan komitmen yang luar biasa
                                            dalam meningkatkan kualitas
                                            pendidikan tinggi. Sistem manajemen
                                            yang baik dan tenaga pendidik yang
                                            kompeten menjadi keunggulan prodi
                                            ini."
                                        </div>
                                    </div>
                                </div>
                                {/* Testimoni 2 */}
                                <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row gap-4 items-start">
                                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-gray-400 text-2xl font-bold">
                                        {/* Placeholder foto */}
                                        <span>•</span>
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-800">
                                            Ms. Siti Aminah, S.Pd
                                        </div>
                                        <a
                                            href="#"
                                            className="text-blue-600 text-sm font-medium hover:underline"
                                        >
                                            Pengawas Dinas Pendidikan
                                        </a>
                                        <div className="mt-3 italic text-gray-600">
                                            "Proses pembelajaran di Sistem
                                            Informasi UMRI sangat baik dengan
                                            pendekatan yang inovatif dan
                                            berorientasi pada mahasiswa.
                                            Fasilitas pendukung juga memadai
                                            untuk menunjang kegiatan belajar
                                            mengajar."
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <BlueBanner
                            title="Temukan Informasi Lengkap Program Studi Sistem Informasi UMRI"
                            description="Jelajahi berbagai informasi penting tentang Program Studi kami, mulai dari kurikulum, profil lulusan, hingga pengumuman terbaru."
                            buttons={[
                                {
                                    text: "Blog",
                                    href: "/blog",
                                    variant: "primary",
                                    icon: true,
                                },
                                {
                                    text: "Berita",
                                    href: "/berita",
                                    variant: "secondary",
                                    icon: false,
                                },
                            ]}
                        />

                        <ProfileCards
                            sectionTitle="Informasi Penting Program Studi"
                            cards={[
                                {
                                    title: "Agenda",
                                    description:
                                        "Jadwal kegiatan, seminar, dan event terbaru di Program Studi Sistem Informasi UMRI.",
                                    link: "/agenda",
                                },
                                {
                                    title: "Tracer Study",
                                    description:
                                        "Survey alumni untuk mengetahui outcome lulusan dan pengembangan karir setelah studi.",
                                    link: "/tracerstudy",
                                },
                                {
                                    title: "Pimpinan & Staff",
                                    description:
                                        "Daftar lengkap pimpinan, dosen, dan staff Program Studi Sistem Informasi UMRI.",
                                    link: "/pimpinan-staff",
                                },
                            ]}
                        />
                    </div>
                </div>

                {/* Modal Zoom Image */}
                <Modal
                    isModalOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    modalStyle="max-w-4xl h-fit"
                >
                    <img
                        src="/assets/images/others/akreditasi.png"
                        alt="Akreditasi Zoom"
                        className="w-full h-auto rounded-xl border-2 border-blue-100 shadow"
                    />
                </Modal>
            </div>
        </>
    );
};

export default Akreditasi;
