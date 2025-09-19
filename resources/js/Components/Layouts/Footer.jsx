import { Link } from "@inertiajs/react";
import {
    ArrowUp,
    Facebook,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Twitter,
    Youtube,
} from "react-feather";
import LogoSI from "/public/assets/images/logo/logo-si.png";
import newLogoSI from "/public/assets/images/logo/si-logo-no-text.png";

export const Footer = () => {
    return (
        <footer className="text-sm md:text-base">
            <div className="py-4 border-y border-gray-300">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
                    <div className="flex lg:justify-between justify-center items-center gap-4">
                        <div className="lg:flex items-center gap-2 hidden">
                            <MapPin size={16} className="text-primary" />
                            Jalan Tuanku Tambusai 28292 Pekanbaru Riau
                        </div>
                        <a
                            href="#topbar"
                            className="flex items-center gap-2 hover:-mt-0.5 transition duration-150 cursor-pointer"
                        >
                            Back to top
                            <ArrowUp size={16} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 md:py-12 py-6 grid lg:grid-cols-4 xs:grid-cols-2 grid-cols-2 gap-x-4 gap-y-10">
                <div className="lg:col-span-1 col-span-2">
                    <div className="flex flex-wrap gap-2">
                        <img
                            src={LogoSI}
                            alt="Lazismu"
                            className="bg-contain h-[100px]"
                        />
                    </div>
                </div>

                <div className="col-span-1">
                    <h5 className="text-primary font-semibold uppercase">
                        Tentang Kami
                    </h5>

                    <div className="mt-4 space-y-3">
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/sambutan"
                        >
                            Kata Sambutan
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="visi-misi"
                        >
                            Visi & Misi
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="akreditasi"
                        >
                            Akreditasi
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/berita"
                        >
                            Berita Sistem Informasi
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/profil-lulusan"
                        >
                            Profil Lulusan
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/kritik-saran"
                        >
                            Kritik & Saran
                        </Link>
                    </div>
                </div>

                <div className="col-span-1">
                    <h5 className="text-primary font-semibold uppercase">
                        Data Prodi
                    </h5>

                    <div className="mt-4 space-y-3">
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/kurikulum"
                        >
                            Kurikulum
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/pimpinan-staff"
                        >
                            Dosen
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/pimpinan-staff"
                        >
                            Tenaga Kependidikan
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/loker-si"
                        >
                            Loker Sistem Informasi
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/tracerstudy"
                        >
                            Alumni
                        </Link>
                        <Link
                            className="block font-medium hover:text-primary transition-all duration-100 hover:ml-2"
                            href="/ruang-mahasiswa"
                        >
                            Mahasiswa
                        </Link>
                    </div>
                </div>

                <div className="lg:col-span-1 col-span-2">
                    <h5 className="text-primary font-semibold uppercase">
                        Kontak Kami
                    </h5>

                    <div className="mt-4 space-y-3">
                        <a
                            href="https://wa.me/6282174241444"
                            className="flex gap-2"
                            target="__blank"
                        >
                            <Phone
                                size={16}
                                className="text-primary shrink-0 mt-1"
                            />
                            +62 123 4567 8901
                        </a>
                        <a
                            href="mailto:official@pwmriau.or.id"
                            className="flex gap-2"
                        >
                            <Mail
                                size={16}
                                className="text-primary shrink-0 mt-1"
                            />
                            sisteminformasi@umri.sch.id
                        </a>
                        <a href="#" className="flex gap-2 lg:hidden">
                            <MapPin
                                size={16}
                                className="text-primary shrink-0 mt-1"
                            />
                            Jl. KH. Ahmad Dahlan No.88, Kp. Melayu, Kec.
                            Sukajadi, Kota Pekanbaru, Riau 28156
                        </a>
                    </div>

                    <div className="border-b border-gray-300 w-full rounded-full my-6"></div>

                    <div className="flex items-center gap-6">
                        <a
                            href="/"
                            target="_blank"
                            className=" hover:-mt-0.5 transition-all duration-100 text-gray-400 hover:text-primary"
                        >
                            <Facebook size={20} />
                        </a>
                        <a
                            href="/"
                            target="_blank"
                            className=" hover:-mt-0.5 transition-all duration-100 text-gray-400 hover:text-primary"
                        >
                            <Twitter size={20} />
                        </a>
                        <a
                            href=""
                            target="_blank"
                            className=" hover:-mt-0.5 transition-all duration-100 text-gray-400 hover:text-primary"
                        >
                            <Instagram size={20} />
                        </a>
                        <a
                            href="/"
                            target="_blank"
                            className=" hover:-mt-0.5 transition-all duration-100 text-gray-400 hover:text-primary"
                        >
                            <Youtube size={20} />
                        </a>
                    </div>
                </div>
            </div>
            <div className="py-6 border-t border-gray-200 bg-gray-100">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-1 md:space-y-0">
                        <p className="flex flex-row space-x-1 transition duration-200 ease-in-out">
                            Built with
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                                className="w-4 mx-1 fill-red-500"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                                    clipRule="evenodd"
                                ></path>
                            </svg>
                            by NodeLab
                        </p>
                        <nav className="flex flex-col md:flex-row items-center space-x-4 space-y-1 md:space-y-0">
                            <p>
                                © 2025&nbsp;
                                <a
                                    className="hover:text-secondary hover:underline decoration-blue-dark decoration-2"
                                    href="/"
                                >
                                    Sistem Informasi - Fasilkom - UMRI
                                </a>
                            </p>
                        </nav>
                    </div>
                </div>
            </div>
        </footer>
    );
};
