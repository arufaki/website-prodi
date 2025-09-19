import { Head } from "@inertiajs/react";
import radius from "/public/assets/images/banner/radius.webp";
import Parallax from "../Components/Elements/Parallax";
import JobCard from "../Components/LokerSI/JobCard";
import JobDetailModal from "../Components/LokerSI/JobDetailModal";
import { useState } from "react";
import { Building2 } from "lucide-react";
import BlueBanner from "../Components/Sambutan/BlueBanner";
import ProfileCards from "../Components/Sambutan/ProfileCards";

const JobVacancy = ({ jobVacancies }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [showAll, setShowAll] = useState(false);

    return (
        <>
            <Head title="Loker SI" />
            <div className="min-h-screen bg-gray-50">
                <Parallax
                    img={radius}
                    title="Loker SI"
                    subtitle="Program Studi Sistem Informasi"
                />
                <div className="max-w-7xl mx-auto px-4 py-10">
                    <h1 className="text-3xl font-bold mb-2">Lowongan Kerja</h1>
                    <p className="mb-6 text-gray-500">
                        Temukan pekerjaan yang kamu suka.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {(showAll
                            ? jobVacancies
                            : jobVacancies.slice(0, 3)
                        ).map((job) => (
                            <JobCard
                                key={job.id}
                                {...job}
                                onClick={() => {
                                    setSelectedJob(job);
                                    setIsModalOpen(true);
                                }}
                            />
                        ))}
                    </div>
                    {!showAll && jobVacancies.length > 3 && (
                        <div className="flex justify-center mt-8">
                            <button
                                className="bg-[#4F46E5] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#4338CA] transition"
                                onClick={() => setShowAll(true)}
                            >
                                Lihat Semua Lowongan
                            </button>
                        </div>
                    )}

                    <JobDetailModal
                        isModalOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        selectedJob={selectedJob}
                    />
                    <div className="container mx-auto">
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
            </div>
        </>
    );
};

export default JobVacancy;
