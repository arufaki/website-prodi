import { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import LogoSI from "/public/assets/images/logo/logo-si.png";
import newLogoSI from "/public/assets/images/logo/si-logo-no-text.png";
import {
    BellIcon,
    BookOpen,
    BookOpenCheck,
    BookOpenIcon,
    BriefcaseIcon,
    Calendar,
    File,
    HomeIcon,
    ImageIcon,
    LayoutGrid,
    LibraryBig,
    LockIcon,
    MessageCircleIcon,
    PenToolIcon,
    ServerIcon,
    TvIcon,
    User2Icon,
    Users2,
    Users2Icon,
} from "lucide-react";

const AdminSidebar = () => {
    const [open, setOpen] = useState(window.innerWidth >= 768);
    const { url } = usePage();

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div
            className={`shrink-0 min-h-screen shadow-xl transition-all duration-300 ${
                open ? "w-[250px]" : "w-16"
            }`}
        >
            <div className={`relative h-16 px-4 shadow-md flex items-center`}>
                {open && (
                    <Link href="/" className="flex items-center">
                        <img
                            src={newLogoSI}
                            alt="Logo SI"
                            className={`h-14 w-auto`}
                        />
                        <span className="text-gray-700 text-xl md:text-xl font-bold tracking-wide">
                            SI Admin
                        </span>
                    </Link>
                )}
                <button
                    onClick={() => setOpen(!open)}
                    className={`absolute right-3 p-2 top-1/2 cursor-pointer -translate-y-1/2 rounded-full ${
                        open
                            ? "hover:bg-primary/10 transition"
                            : "bg-primary/10"
                    }`}
                >
                    <LayoutGrid
                        className={`h-5 ${
                            open ? "text-gray-700" : "text-primary"
                        }`}
                    />
                </button>
            </div>
            <ul className="mt-4 space-y-2">
                {[
                    {
                        label: "Dashboard",
                        link: "/admin/dashboard",
                        icon: (
                            <HomeIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    // {
                    //     label: "Agenda",
                    //     link: "/admin/agenda",
                    //     icon: (
                    //         <Calendar className="h-5 hover:text-primary transition duration-150" />
                    //     ),
                    // },
                    {
                        label: "Banner",
                        link: "/admin/banner",
                        icon: (
                            <TvIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Berita",
                        link: "/admin/berita",
                        icon: (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="h-6 hover:text-primary transition duration-500"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z"
                                />
                            </svg>
                        ),
                    },
                    {
                        label: "Blog",
                        link: "/admin/blog",
                        icon: (
                            <PenToolIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Forum",
                        link: "/admin/forum-thread",
                        icon: (
                            <LibraryBig className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Kurikulum",
                        link: "/admin/kurikulum",
                        icon: (
                            <BookOpenCheck className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Kritik & Saran",
                        link: "/admin/kritik-saran",
                        icon: (
                            <MessageCircleIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Loker SI",
                        link: "/admin/job-vacancy",
                        icon: (
                            <BriefcaseIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Pengumuman",
                        link: "/admin/pengumuman",
                        icon: (
                            <BellIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Ruang Mahasiswa",
                        link: "/admin/ruang-mahasiswa",
                        icon: (
                            <Users2Icon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Struktural",
                        link: "/admin/struktural",
                        icon: (
                            <Users2 className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Tracer Study",
                        link: "/admin/tracerstudy",
                        icon: (
                            <BookOpenIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Mahasiswa",
                        link: "/admin/mahasiswa",
                        icon: (
                            <Users2Icon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Visi & Misi",
                        link: "/admin/visi-misi",
                        icon: (
                            <BookOpen className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Profil Lulusan",
                        link: "/admin/profil-lulusan",
                        icon: (
                            <File className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Role Permission",
                        link: "/admin/permission",
                        icon: (
                            <LockIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "User",
                        link: "/admin/users",
                        icon: (
                            <User2Icon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    // {
                    //     label: "Galeri",
                    //     link: "/admin/galeri",
                    //     icon: (
                    //         <ImageIcon className="h-5 hover:text-primary transition duration-150" />
                    //     ),
                    // },
                ].map(({ label, icon, link }, index) => (
                    <li key={index}>
                        <Link
                            href={link}
                            className={`relative flex items-center px-4 py-2.5 text-sm font-semibold transition-all duration-100 ${
                                open ? "gap-2.5" : "justify-center"
                            } ${
                                url.startsWith(link)
                                    ? "bg-primary/10 overflow-hidden text-primary after:absolute after:top-1/2 after:-translate-y-1/2 after:-right-1 after:w-2 after:rounded-full after:bg-primary after:h-[80%]"
                                    : "text-gray-700 hover:bg-primary/10 hover:text-primary"
                            }`}
                        >
                            {icon}
                            <span
                                className={`overflow-hidden transition-all duration-300 ${
                                    open ? "w-full" : "w-0 opacity-0"
                                }`}
                            >
                                {label}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminSidebar;
