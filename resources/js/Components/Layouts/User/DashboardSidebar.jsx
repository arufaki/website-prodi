import { Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import LogoSI from "/public/assets/images/logo/logo-si.png";
import newLogoSI from "/public/assets/images/logo/si-logo-no-text.png";
import {
    BookOpenIcon,
    File,
    LayoutGrid,
    LucideHome,
    MessageCircleMore,
    PenToolIcon,
    BriefcaseIcon,
} from "lucide-react";

const DashboardSidebar = ({ auth }) => {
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
                            className={`h-9 w-auto`}
                        />
                        <span className="text-gray-700 text-xl md:text-xl font-bold tracking-wide">
                            SI UMRI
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
                        link: "/user/dashboard",
                        icon: (
                            <LucideHome className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Forum",
                        link: "/forum",
                        icon: (
                            <MessageCircleMore className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Tracer Study",
                        link: "/user/tracerstudy",
                        icon: (
                            <BookOpenIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Blog Mahasiswa",
                        link: "/user/blog",
                        icon: (
                            <PenToolIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Loker SI",
                        link: "/user/job-vacancy",
                        icon: (
                            <BriefcaseIcon className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
                    {
                        label: "Repository Kerja Praktek",
                        link: "/user/repository-practice",
                        icon: (
                            <File className="h-5 hover:text-primary transition duration-150" />
                        ),
                    },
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

export default DashboardSidebar;
