import { Head } from "@inertiajs/react";
import Parallax from "../Components/Elements/Parallax";
import radius from "/public/assets/images/banner/radius.webp";
import { useState } from "react";
import Ormawa from "../Components/RuangMahasiswa/Ormawa";
import FileAkademik from "../Components/RuangMahasiswa/FileAkademik";
import RepositoryKp from "../Components/RuangMahasiswa/RepositoryKp";
import ProfileCards from "../Components/Sambutan/ProfileCards";
import BlueBanner from "../Components/Sambutan/BlueBanner";

const RuangMahasiswa = ({ ormawas, academicFiles, repositoryPractices }) => {
    const [activeTab, setActiveTab] = useState("Ormawa");
    const tabs = ["Ormawa", "File Akademik", "Repository Kerja Praktek"];
    return (
        <>
            <Head title="Ruang Mahasiswa" />
            <div className="min-h-screen bg-gray-50">
                <Parallax
                    img={radius}
                    title="RUANG MAHASISWA"
                    subtitle="PROGRAM STUDI SISTEM INFORMASI"
                />
                <div className="relative bg-gray-50 -mt-32">
                    <div className="container mx-auto px-4 py-16">
                        <div className="bg-blue-50 w-full flex flex-col sm:flex-row rounded-lg overflow-x-auto">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`flex-1 py-3 text-center transition-colors duration-200 min-w-[140px] sm:min-w-0 ${
                                        activeTab === tab
                                            ? "bg-white text-gray-700 font-semibold shadow"
                                            : "bg-blue-50 text-blue-600 hover:bg-white"
                                    }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div
                            className={`w-full bg-white rounded-lg shadow p-4 sm:p-6 mt-4 ${
                                activeTab === "Ormawa"
                                    ? "flex flex-wrap gap-4 justify-center"
                                    : ""
                            }`}
                        >
                            {activeTab === "Ormawa" &&
                                ormawas.map((ormawa) => (
                                    <Ormawa key={ormawa.id} ormawa={ormawa} />
                                ))}
                            {activeTab === "File Akademik" && (
                                <FileAkademik academicFiles={academicFiles} />
                            )}
                            {activeTab === "Repository Kerja Praktek" && (
                                <RepositoryKp
                                    repositoryPractices={repositoryPractices}
                                />
                            )}
                        </div>
                    </div>
                </div>
                <div className="container mx-auto px-4">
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
        </>
    );
};

export default RuangMahasiswa;
