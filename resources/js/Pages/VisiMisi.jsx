import { Head } from "@inertiajs/react";
import radius from "/public/assets/images/banner/radius.webp";
import Parallax from "../Components/Elements/Parallax";
import BlueBanner from "../Components/Sambutan/BlueBanner";
import ProfileCards from "../Components/Sambutan/ProfileCards";

const visi = `Mewujudkan Program Studi Sistem Informasi FASILKOM UMRI sebagai lembaga pendidikan tinggi yang bermarwah dan bermartabat, menguasai IPTEK yang sesuai dengan keilmuan dan keterampilan dalam bidang sistem informasi yang berlandaskan kepada Al-Islam dan Kemuhammadiyahan.`;

const misi = [
    "Menciptakan suasana islami dan menerapkan nilai-nilai Islam di lingkungan program studi sistem informasi sehingga dapat mencirikan program studi Sistem Informasi.",
    "Menyelenggarakan pendidikan dalam bidang sistem informasi yang berkualitas dan berstandarkan nasional dan menuju standar internasional dalam upaya menciptakan tenaga-tenaga profesional dalam bidang sistem informasi.",
    "Meningkatkan penelitian dan inovasi dalam bidang teknologi informasi dan sistem informasi sesuai dengan keahlian tenaga pendidik dan kebutuhan masyarakat yang makin maju, sehingga bermanfaat bagi individu, institusi, masyarakat dan negara.",
    "Menyelenggarakan kegiatan pengabdian dan pemberdayaan masyarakat yang mengutamakan implementasi temuan-temuan terbaru di bidang sistem informasi.",
    "Melaksanakan kegiatan kerjasama dengan berbagai instansi untuk mengembangkan dan meningkatkan seluruh program di program studi sistem informasi.",
];

const tujuan = [
    "Menghasilkan lulusan yang memiliki kompetensi di bidang sistem informasi yang berlandaskan nilai-nilai Islam dan Kemuhammadiyahan.",
    "Menghasilkan lulusan yang mampu mengembangkan dan menerapkan teknologi informasi untuk memecahkan masalah di masyarakat.",
    "Menghasilkan penelitian yang berkualitas dan bermanfaat bagi pengembangan ilmu pengetahuan dan teknologi.",
    "Menghasilkan pengabdian masyarakat yang berkontribusi pada peningkatan kualitas hidup masyarakat.",
    "Menjalin kerjasama dengan berbagai pihak untuk meningkatkan kualitas pendidikan dan pengembangan program studi.",
];

const sasaran = [
    "Terwujudnya lulusan yang memiliki kompetensi di bidang sistem informasi yang berlandaskan nilai-nilai Islam dan Kemuhammadiyahan.",
    "Terwujudnya lulusan yang mampu mengembangkan dan menerapkan teknologi informasi untuk memecahkan masalah di masyarakat.",
    "Terwujudnya penelitian yang berkualitas dan bermanfaat bagi pengembangan ilmu pengetahuan dan teknologi.",
    "Terwujudnya pengabdian masyarakat yang berkontribusi pada peningkatan kualitas hidup masyarakat.",
    "Terwujudnya kerjasama dengan berbagai pihak untuk meningkatkan kualitas pendidikan dan pengembangan program studi.",
];

const VisiMisi = ({ visiMisi }) => {
    const data = (Array.isArray(visiMisi) ? visiMisi[0] : visiMisi) || {};

    const getItems = (key) => {
        const list = Array.isArray(data[key]) ? data[key] : [];
        if (!list.length) return null;
        return [...list]
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((item) => item.content);
    };

    const visiData = getItems("visi")?.join(" ") || visi;
    const misiData = getItems("misi") ?? misi;
    const tujuanData = getItems("tujuan") ?? tujuan;
    const sasaranData = getItems("sasaran") ?? sasaran;

    return (
        <>
            <Head title="Visi Misi" />
            <div className="min-h-screen bg-gray-50">
                {/* Parallax Header */}
                <Parallax
                    img={radius}
                    title="VISI & MISI"
                    subtitle="PROGRAM STUDI SISTEM INFORMASI"
                />

                {/* Content Section */}
                <div className="relative bg-gray-50 -mt-32">
                    <div className="container mx-auto px-4 py-16">
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 transform transition-all duration-300 hover:scale-[1.02]">
                            {/* Visi */}
                            <div className="mb-12">
                                <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">
                                    VISI
                                </h2>
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    {visiData}
                                </p>
                            </div>

                            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-12" />

                            {/* Misi */}
                            <div className="mb-12">
                                <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">
                                    MISI
                                </h2>
                                <ol className="space-y-6">
                                    {misiData.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex gap-4 text-gray-700 text-lg leading-relaxed"
                                        >
                                            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold">
                                                {idx + 1}
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-12" />

                            {/* Tujuan */}
                            <div className="mb-12">
                                <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">
                                    TUJUAN
                                </h2>
                                <ol className="space-y-6">
                                    {tujuanData.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex gap-4 text-gray-700 text-lg leading-relaxed"
                                        >
                                            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold">
                                                {idx + 1}
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-12" />

                            {/* Sasaran */}
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold text-blue-700 mb-6">
                                    SASARAN
                                </h2>
                                <ol className="space-y-6">
                                    {sasaranData.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex gap-4 text-gray-700 text-lg leading-relaxed"
                                        >
                                            <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold">
                                                {idx + 1}
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                        <BlueBanner
                            title="Temukan Informasi Lengkap Program Studi Sistem Informasi UMRI"
                            description="Jelajahi berbagai informasi penting tentang Program Studi kami, mulai dari kurikulum, profil lulusan, hingga pengumuman terbaru."
                            buttons={[
                                {
                                    text: "Kurikulum",
                                    href: "/kurikulum",
                                    variant: "primary",
                                    icon: true,
                                },
                                {
                                    text: "Profil Lulusan",
                                    href: "/profil-lulusan",
                                    variant: "secondary",
                                    icon: false,
                                },
                            ]}
                        />

                        <ProfileCards
                            sectionTitle="Informasi Penting Program Studi"
                            cards={[
                                {
                                    title: "Kurikulum",
                                    description:
                                        "Kurikulum terbaru Program Studi Sistem Informasi UMRI yang mengikuti perkembangan teknologi",
                                    link: "/kurikulum",
                                },
                                {
                                    title: "Pengumuman",
                                    description:
                                        "Informasi terbaru dan pengumuman penting dari Program Studi Sistem Informasi UMRI",
                                    link: "/pengumuman",
                                },
                                {
                                    title: "Blog",
                                    description:
                                        "Artikel dan informasi terkini dari Program Studi Sistem Informasi UMRI",
                                    link: "/blog",
                                },
                            ]}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default VisiMisi;
