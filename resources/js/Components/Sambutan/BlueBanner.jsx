import { Link } from "@inertiajs/react";
import { ChevronRight } from "react-feather";

const BlueBanner = ({
    title = "Ingin Mengenal Sistem Informasi UMRI Lebih Jauh?",
    description = "Jelajahi profil lengkap prodi kami untuk mengetahui visi, misi, akreditas, dan pimpinan staff Sistem Informasi UMRI.",
    buttons = [
        {
            text: "Visi & Misi",
            href: "/visi-misi",
            variant: "primary", // primary atau secondary
            icon: true,
        },
        {
            text: "Pimpinan & Staff",
            href: "/pimpinan-staff",
            variant: "secondary",
            icon: false,
        },
    ],
}) => {
    return (
        <div className="w-full mt-12 bg-primary text-white p-6 md:p-8 rounded-lg shadow-md mb-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2 md:w-2/3">
                    <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
                    <p className="text-white/90 text-sm md:text-base">
                        {description}
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    {buttons.map((button, index) => (
                        <Link
                            key={index}
                            href={button.href}
                            className={`flex items-center justify-center gap-2 ${
                                button.variant === "primary"
                                    ? "bg-white text-blue-600 hover:bg-blue-50"
                                    : "bg-blue-600 text-white border border-white hover:bg-blue-700"
                            } px-4 py-2 rounded-md font-medium transition-colors duration-200`}
                        >
                            {button.text}
                            {button.icon && (
                                <ChevronRight className="h-4 w-4" />
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlueBanner;
