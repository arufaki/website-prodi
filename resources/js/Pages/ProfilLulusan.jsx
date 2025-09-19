import React from "react";
import { Head } from "@inertiajs/react";
import radius from "/public/assets/images/banner/radius.webp";
import Parallax from "../Components/Elements/Parallax";
import { UserCheck, Award, Users, BookOpen } from "react-feather";
import ProfileCards from "../Components/Sambutan/ProfileCards";
import BlueBanner from "../Components/Sambutan/BlueBanner";

const ProfilLulusan = ({ profiles = {} }) => {
    return (
        <>
            <Head title="Profil Lulusan" />
            <div className="min-h-screen bg-gray-50">
                {/* Parallax Header */}
                <Parallax
                    img={radius}
                    title="PROFIL LULUSAN"
                    subtitle="PROGRAM STUDI SISTEM INFORMASI"
                />

                {/* Content Section */}
                <div className="relative bg-gray-50 -mt-32">
                    <div className="container mx-auto px-4 py-16">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Profil Lulusan */}
                            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-xl transition-shadow">
                                <div className="mb-4 w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                                    <UserCheck className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="text-xl md:text-2xl font-bold mb-4 text-blue-700 text-center">
                                    Profil Lulusan
                                </h2>
                                <ul className="space-y-3 w-full">
                                    {profiles?.profil?.map((gp, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-3 text-gray-700 bg-blue-50 rounded-lg px-3 py-2"
                                        >
                                            <span className="mt-1 w-3 h-3 bg-blue-500 rounded-full inline-block" />
                                            <span>{gp.content}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Kompetensi Lulusan Program Studi */}
                            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-xl transition-shadow">
                                <div className="mb-4 w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                                    <Award className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="text-xl md:text-2xl font-bold mb-4 text-blue-700 text-center">
                                    Kompetensi Lulusan Program Studi
                                </h2>
                                <ul className="space-y-3 w-full">
                                    {profiles?.kompetensi_prodi?.map(
                                        (gp, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3 text-gray-700 bg-blue-50 rounded-lg px-3 py-2"
                                            >
                                                <span className="mt-1 w-3 h-3 bg-blue-500 rounded-full inline-block" />
                                                <span>{gp.content}</span>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>

                            {/* Kompetensi Lulusan Universitas */}
                            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:shadow-xl transition-shadow">
                                <div className="mb-4 w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                                    <BookOpen className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="text-xl md:text-2xl font-bold mb-4 text-blue-700 text-center">
                                    Kompetensi Lulusan Universitas
                                </h2>
                                <ul className="space-y-3 w-full">
                                    {profiles?.kompetensi_universitas?.map(
                                        (gp, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3 text-gray-700 bg-blue-50 rounded-lg px-3 py-2"
                                            >
                                                <span className="mt-1 w-3 h-3 bg-blue-500 rounded-full inline-block" />
                                                <span>{gp.content}</span>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        </div>

                        <BlueBanner
                            title="Butuh Info Pimpinan & Staff?"
                            description="Lihat daftar lengkap pimpinan, dosen, dan staff Program Studi Sistem Informasi UMRI serta berita terbaru."
                            buttons={[
                                {
                                    text: "Pimpinan & Staff",
                                    href: "/pimpinan-staff",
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
                            sectionTitle="Info Lain yang Wajib Kamu Tahu"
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
            </div>
        </>
    );
};

export default ProfilLulusan;
