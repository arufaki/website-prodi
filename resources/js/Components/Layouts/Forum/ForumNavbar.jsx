import {
    MessageCircle,
    BookOpen,
    GraduationCap,
    Users,
    HelpCircle,
    Calendar,
    MoreHorizontal,
    X,
    Home,
    Menu,
} from "lucide-react";
import useCrud from "../../../hooks/useCrud";
import CreateThreadModal from "../../Forum/CreateThreadModal";
import { useMemo, useState } from "react";
import { Link, usePage } from "@inertiajs/react";

const ForumNavbar = ({ forumData, isOpen, onClose }) => {
    const { activeCategory } = usePage().props;
    const [isCategoryPopupOpen, setIsCategoryPopupOpen] = useState(false);
    const { setIsModalOpen, isModalOpen } = useCrud({
        title: "",
        content: "",
        thread_image: null,
    });

    // Menghitung jumlah thread untuk setiap kategori
    const categoryCounts = useMemo(() => {
        const counts = {
            semua:
                forumData?.threads?.filter(
                    (thread) => thread.status === "approved"
                ).length || 0,
            akademik:
                forumData?.threads?.filter(
                    (thread) =>
                        thread.category === "akademik" &&
                        thread.status === "approved"
                ).length || 0,
            kampus:
                forumData?.threads?.filter(
                    (thread) =>
                        thread.category === "kampus" &&
                        thread.status === "approved"
                ).length || 0,
            organisasi:
                forumData?.threads?.filter(
                    (thread) =>
                        thread.category === "organisasi" &&
                        thread.status === "approved"
                ).length || 0,
            "event-kampus":
                forumData?.threads?.filter(
                    (thread) =>
                        thread.category === "event-kampus" &&
                        thread.status === "approved"
                ).length || 0,
            "tanya-jawab":
                forumData?.threads?.filter(
                    (thread) =>
                        thread.category === "tanya-jawab" &&
                        thread.status === "approved"
                ).length || 0,
            lainnya:
                forumData?.threads?.filter(
                    (thread) =>
                        thread.category === "lainnya" &&
                        thread.status === "approved"
                ).length || 0,
        };
        return counts;
    }, [forumData?.threads]);

    // Kategori untuk desktop sidebar
    const categories = [
        {
            name: "Semua Diskusi",
            icon: <MessageCircle className="w-5 h-5" />,
            path: "/forum",
            count: categoryCounts.semua,
        },
        {
            name: "Akademik",
            icon: <BookOpen className="w-5 h-5" />,
            path: "/forum/kategori/akademik",
            count: categoryCounts.akademik,
        },
        {
            name: "Kampus",
            icon: <GraduationCap className="w-5 h-5" />,
            path: "/forum/kategori/kampus",
            count: categoryCounts.kampus,
        },
        {
            name: "Organisasi",
            icon: <Users className="w-5 h-5" />,
            path: "/forum/kategori/organisasi",
            count: categoryCounts.organisasi,
        },
        {
            name: "Event Kampus",
            icon: <Calendar className="w-5 h-5" />,
            path: "/forum/kategori/event-kampus",
            count: categoryCounts["event-kampus"],
        },
        {
            name: "Tanya Jawab",
            icon: <HelpCircle className="w-5 h-5" />,
            path: "/forum/kategori/tanya-jawab",
            count: categoryCounts["tanya-jawab"],
        },
        {
            name: "Lainnya",
            icon: <MoreHorizontal className="w-5 h-5" />,
            path: "/forum/kategori/lainnya",
            count: categoryCounts.lainnya,
        },
    ];

    // Navigasi utama untuk mobile bottom nav
    const mainNavItems = [
        {
            name: "Beranda",
            icon: <Home className="w-6 h-6" />,
            path: "/forum",
        },
        {
            name: "Kategori",
            icon: <Menu className="w-6 h-6" />,
            onClick: () => setIsCategoryPopupOpen(true),
        },
        {
            name: "Diskusi Baru",
            icon: <MessageCircle className="w-6 h-6" />,
            onClick: () => {
                setIsModalOpen(true);
                onClose();
            },
        },
    ];

    // Mobile sidebar overlay
    const MobileSidebar = () => (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden">
            <div className="absolute inset-y-0 left-0 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Kategori Forum
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-500 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="p-4">
                    <ul className="space-y-1">
                        {categories.map((category, index) => (
                            <li key={index}>
                                <Link
                                    href={category.path}
                                    onClick={onClose}
                                    className={`flex items-center gap-2 w-full p-2.5 rounded-lg hover:bg-gray-50 transition ${
                                        activeCategory ===
                                            category.path.split("/").pop() ||
                                        (!activeCategory &&
                                            category.path === "/forum")
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-gray-700"
                                    }`}
                                >
                                    {category.icon}
                                    <span>{category.name}</span>
                                    <span className="ml-auto bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                                        {category.count}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );

    // Desktop sidebar
    const DesktopSidebar = () => (
        <aside className="hidden md:block w-64 p-4 bg-white">
            <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-lg mb-6 transition cursor-pointer"
            >
                Mulai Diskusi Baru
            </button>

            <ul className="space-y-1">
                {categories.map((category, index) => (
                    <li key={index}>
                        <Link
                            href={category.path}
                            className={`flex items-center gap-2 w-full p-2.5 rounded-lg hover:bg-gray-50 transition ${
                                activeCategory ===
                                    category.path.split("/").pop() ||
                                (!activeCategory && category.path === "/forum")
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-gray-700"
                            }`}
                        >
                            {category.icon}
                            <span>{category.name}</span>
                            <span className="ml-auto bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                                {category.count}
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </aside>
    );

    // Mobile bottom navigation
    const MobileBottomNav = () => (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-40">
            <div className="flex items-center justify-around px-2 py-2">
                {mainNavItems.map((item, index) => (
                    <div key={index} className="flex-1">
                        {item.path ? (
                            <Link
                                href={item.path}
                                className="flex flex-col items-center justify-center p-2 text-gray-600 hover:text-blue-500 transition-colors"
                            >
                                {item.icon}
                                <span className="text-xs mt-1">
                                    {item.name}
                                </span>
                            </Link>
                        ) : (
                            <button
                                onClick={item.onClick}
                                className="w-full flex flex-col items-center justify-center p-2 text-gray-600 hover:text-blue-500 transition-colors"
                            >
                                {item.icon}
                                <span className="text-xs mt-1">
                                    {item.name}
                                </span>
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </nav>
    );

    // Mobile Category Popup
    const CategoryPopup = () => (
        <div className="fixed inset-0 bg-opacity-50 z-50 md:hidden">
            <div className="fixed bottom-0 left-0 border-t border-gray-200 right-0 bg-white rounded-t-2xl shadow-lg transform transition-transform duration-300 ease-in-out">
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Pilih Kategori
                    </h2>
                    <button
                        onClick={() => setIsCategoryPopupOpen(false)}
                        className="p-2 text-gray-500 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="p-4 max-h-[70vh] overflow-y-auto">
                    <ul className="space-y-2">
                        {categories.map((category, index) => (
                            <li key={index}>
                                <Link
                                    href={category.path}
                                    onClick={() => {
                                        setIsCategoryPopupOpen(false);
                                        onClose();
                                    }}
                                    className={`flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 transition ${
                                        activeCategory ===
                                            category.path.split("/").pop() ||
                                        (!activeCategory &&
                                            category.path === "/forum")
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-gray-700"
                                    }`}
                                >
                                    <div className="p-2 bg-gray-100 rounded-lg">
                                        {category.icon}
                                    </div>
                                    <div className="flex-1">
                                        <span className="font-medium">
                                            {category.name}
                                        </span>
                                        <span className="block text-sm text-gray-500">
                                            {category.count} diskusi
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Sidebar */}
            {isOpen && <MobileSidebar />}

            {/* Desktop Sidebar */}
            <DesktopSidebar />

            {/* Mobile Bottom Navigation */}
            <MobileBottomNav />

            {/* Category Popup */}
            {isCategoryPopupOpen && <CategoryPopup />}

            {/* Add padding bottom for mobile to account for bottom nav */}
            <div className="pb-16 md:pb-0" />

            <CreateThreadModal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
            />
        </>
    );
};

export default ForumNavbar;
