import { Link, router, usePage } from "@inertiajs/react";
import { ChevronDown, Search, User } from "react-feather";
import LogoSI from "../../../../public/assets/images/logo/logo-si.png";
import newLogoSI from "../../../../public/assets/images/logo/si-logo-no-text.png";
import { useEffect, useState } from "react";

const menus = [
    { name: "Beranda", link: "/" },
    {
        name: "Profil",
        link: "/",
        submenus: [
            { name: "Sambutan Kaprodi", link: "/sambutan" },
            { name: "Visi Misi", link: "/visi-misi" },
            { name: "Akreditasi", link: "/akreditasi" },
            { name: "Pimpinan & Staff", link: "/pimpinan-staff" },
        ],
    },
    {
        name: "Akademik",
        link: "/",
        submenus: [
            { name: "Profil Lulusan", link: "/profil-lulusan" },
            { name: "Kurikulum", link: "/kurikulum" },
        ],
    },
    { name: "Ruang Mahasiswa", link: "/ruang-mahasiswa" },
    {
        name: "Alumni",
        link: "/",
        submenus: [
            { name: "Tracer Study", link: "/tracerstudy" },
            { name: "Loker SI", link: "/loker-si" },
        ],
    },
    {
        name: "Artikel",
        link: "/",
        submenus: [
            // { name: "Agenda", link: "/agenda" },
            { name: "Berita", link: "/berita" },
            { name: "Blog Mahasiswa", link: "/blog" },
            { name: "Pengumuman", link: "/pengumuman" },
        ],
    },
    { name: "Forum", link: "/forum" },
];

export const Navbar = () => {
    const { props } = usePage();
    const user = props.auth?.user;

    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [openMenu, setOpenMenu] = useState(null);
    const [openDropdown, setOpenDropdown] = useState(null);

    useEffect(() => {
        document.body.classList.toggle("overflow-hidden", isOpen);
        return () => document.body.classList.remove("overflow-hidden");
    }, [isOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest(".navbar-dropdown")) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        setOpenDropdown(null);
    }, [window.location.pathname]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const toggleMenuNav = (index) => {
        setOpenMenu(openMenu === index ? null : index);
    };

    const handleClick = () => {
        if (user) {
            router.visit("/user/dashboard");
        } else {
            router.visit(`/login`);
        }
    };

    return (
        <nav
            className={`sticky top-0 w-full z-50 backdrop-blur-xl backdrop-saturate-150 shadow transition-all duration-300 bg-white/70 ${
                isOpen && !isScrolled ? "-translate-y-10" : ""
            }`}
        >
            <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 flex justify-between items-center ">
                <div
                    className="hamburger flex flex-col gap-2 cursor-pointer min-[1025px]:hidden"
                    onClick={toggleMenu}
                >
                    <span
                        className={`block px-[15px] py-[1px] h-0.5 bg-dark rounded-full transition-transform duration-300 ${
                            isOpen ? "rotate-45 translate-y-1" : ""
                        }`}
                    ></span>
                    <span
                        className={`block h-0.5 bg-dark rounded-full transition-transform duration-300 ${
                            isOpen ? "-rotate-45 -translate-y-1.5" : ""
                        }`}
                    ></span>
                </div>
                <div
                    className={`menu-expanded fixed top-[82px] left-0 w-full bg-gray-100 dark:bg-dark-800 min-[1025px]:hidden min-h-screen transition-all duration-300 ${
                        isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                >
                    <ul className="mx-auto container px-8 py-4">
                        {menus.map((menu, index) => (
                            <li key={index} className="relative">
                                {menu.submenus ? (
                                    <>
                                        <button
                                            onClick={() => toggleMenuNav(index)}
                                            className=" w-full text-left py-4 font-bold text-[18px] border-b text-dark/50 border-gray-300 hover:text-primary transition duration-150 flex flex-row justify-between cursor-pointer"
                                        >
                                            {menu.name}
                                            <ChevronDown
                                                className={`transition-transform ${
                                                    openMenu === index
                                                        ? "rotate-180"
                                                        : ""
                                                }`}
                                            />
                                        </button>
                                        <div
                                            className={`transition-all duration-300 overflow-hidden ${
                                                openMenu === index
                                                    ? "max-h-96 opacity-100"
                                                    : "max-h-0 opacity-0"
                                            }`}
                                        >
                                            {menu.submenus.map(
                                                (sub, subIndex) => (
                                                    <a
                                                        key={subIndex}
                                                        href={sub.link}
                                                        className="block px-3 py-2 first:mt-2 font-bold transition duration-150 rounded-md text-dark/50 hover:text-primary cursor-pointer"
                                                    >
                                                        {sub.name}
                                                    </a>
                                                )
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <a
                                        href={menu.link}
                                        className="block py-4 font-bold text-[18px] border-b text-dark/50 border-gray-300 hover:text-primary transition duration-150"
                                    >
                                        {menu.name}
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
                <Link href="/" className="flex items-center">
                    <img
                        src={newLogoSI}
                        alt="Logo Sistem Informasi"
                        className="w-20 py-3"
                    />
                    <span className="text-gray-700 text-xl md:text-xl font-bold tracking-wide">
                        Sistem Informasi UMRI
                    </span>
                </Link>

                <div className="flex items-center justify-end gap-8 max-[1025px]:hidden">
                    {menus.map((menu, index) => (
                        <div
                            key={index}
                            className="relative navbar-dropdown py-5"
                        >
                            {menu.submenus ? (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenDropdown(
                                            openDropdown === index
                                                ? null
                                                : index
                                        )
                                    }
                                    className={`transition duration-150 font-medium text-sm flex items-center gap-2 ${
                                        openDropdown === index
                                            ? "text-[#ffcb06]"
                                            : ""
                                    }`}
                                >
                                    {menu.name}
                                    <ChevronDown
                                        size={16}
                                        className={`transition duration-150 ${
                                            openDropdown === index
                                                ? "-rotate-180"
                                                : ""
                                        }`}
                                    />
                                </button>
                            ) : (
                                <Link
                                    href={menu.link}
                                    className="transition duration-150 font-medium text-sm hover:text-[#ffcb06]"
                                >
                                    {menu.name}
                                </Link>
                            )}
                            {menu.submenus && openDropdown === index && (
                                <div className="absolute block top-16 left-1/2 -translate-x-1/2 bg-white shadow-2xl rounded-lg overflow-hidden z-50">
                                    {menu.submenus.map((submenu, subIndex) => (
                                        <Link
                                            key={subIndex}
                                            href={submenu.link}
                                            className="hover:bg-[#ffcb06] hover:text-white transition duration-150 font-medium text-nowrap block py-2.5 px-4 border-b border-slate-100 last:border-none"
                                        >
                                            {submenu.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <User
                    className="min-[1025px]:hidden cursor-pointer"
                    onClick={handleClick}
                />
            </div>
        </nav>
    );
};
