import { useState } from "react";
import { Link } from "@inertiajs/react";
import ThreadItem from "../../Components/Forum/ThreadItem";
import { router } from "@inertiajs/react";
import UserThreadsModal from "../../Components/Forum/UserThreadsModal";

const Forum = ({ user, threads = [], stuckThreads }) => {
    const [isUserThreadsModalOpen, setIsUserThreadsModalOpen] = useState(false);
    const [sortBy, setSortBy] = useState("latest");
    const [isSelectOpen, setIsSelectOpen] = useState(false);

    // Fungsi untuk memformat tanggal
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return "Hari ini";
        } else if (diffDays === 1) {
            return "Kemarin";
        } else {
            return date.toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            });
        }
    };

    // Fungsi untuk mengurutkan thread
    const getSortedThreads = () => {
        const threadsCopy = [...formattedThreads];

        switch (sortBy) {
            case "latest":
                return threadsCopy.sort(
                    (a, b) => new Date(b.created_at) - new Date(a.created_at)
                );
            case "oldest":
                return threadsCopy.sort(
                    (a, b) => new Date(a.created_at) - new Date(b.created_at)
                );
            case "popular":
                return threadsCopy.sort(
                    (a, b) => (b.comments || 0) - (a.comments || 0)
                );
            default:
                return threadsCopy;
        }
    };

    // Fungsi untuk menangani perubahan filter
    const handleSortChange = (value) => {
        setSortBy(value);
        setIsSelectOpen(false);
    };

    // Fungsi untuk mendapatkan label berdasarkan value
    const getSortLabel = (value) => {
        switch (value) {
            case "latest":
                return "Terbaru";
            case "popular":
                return "Populer";
            case "oldest":
                return "Terlama";
            default:
                return "Terbaru";
        }
    };

    // Format data thread
    const formattedThreads = Array.isArray(threads)
        ? threads.map((thread) => ({
              ...thread,
              time: formatDate(thread.created_at),
              categoryColor: "border-blue-500",
              comments: thread.posts?.length || 0,
              following: false,
              profile: thread.user?.name?.charAt(0) || "A",
          }))
        : [];

    if (!user) {
        router.visit(`/login?redirect=/forum`);
        return null;
    }

    // Dapatkan thread yang sudah diurutkan
    const sortedThreads = getSortedThreads();

    return (
        <div className="w-full">
            {/* Filter dan button tetap fixed */}
            <div className="flex gap-2 items-center justify-between mb-6">
                <div className="relative max-w-40">
                    {/* Custom Select Button */}
                    <button
                        onClick={() => setIsSelectOpen(!isSelectOpen)}
                        className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 flex items-center justify-between"
                    >
                        <span className="text-gray-700 font-medium">
                            {getSortLabel(sortBy)}
                        </span>
                        <svg
                            className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                                isSelectOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </button>

                    {/* Custom Dropdown Options */}
                    {isSelectOpen && (
                        <div className="absolute z-10 w-40 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                            {[
                                {
                                    value: "latest",
                                    label: "Terbaru",
                                    icon: "🕒",
                                },
                                {
                                    value: "popular",
                                    label: "Populer",
                                    icon: "🔥",
                                },
                                {
                                    value: "oldest",
                                    label: "Terlama",
                                    icon: "📅",
                                },
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() =>
                                        handleSortChange(option.value)
                                    }
                                    className={`w-full px-4 py-2.5 text-left hover:bg-blue-50 transition-colors duration-150 flex items-center gap-2 ${
                                        sortBy === option.value
                                            ? "bg-blue-50 text-blue-600 font-medium"
                                            : "text-gray-700"
                                    }`}
                                >
                                    <span className="text-lg">
                                        {option.icon}
                                    </span>
                                    <span>{option.label}</span>
                                    {sortBy === option.value && (
                                        <svg
                                            className="w-5 h-5 ml-auto text-blue-600"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                {stuckThreads && stuckThreads.length > 0 && (
                    <div className="relative">
                        <button
                            onClick={() => setIsUserThreadsModalOpen(true)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors cursor-pointer"
                        >
                            Diskusi Anda
                        </button>
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {stuckThreads.length}
                        </span>
                    </div>
                )}
            </div>

            {/* Bagian thread yang bisa di-scroll */}
            <div className="md:overflow-y-auto md:max-h-[calc(100vh-16rem)] md:pr-2">
                <div className="space-y-4">
                    {sortedThreads.length > 0 ? (
                        sortedThreads.map((thread) => (
                            <Link
                                key={thread.id}
                                href={`/forum/detail/${thread.slug}`}
                                className="block"
                            >
                                <ThreadItem thread={thread} user={user} />
                            </Link>
                        ))
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            Belum ada thread yang dibuat
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Diskusi User */}
            <UserThreadsModal
                isOpen={isUserThreadsModalOpen}
                onClose={() => setIsUserThreadsModalOpen(false)}
                stuckThreads={stuckThreads}
            />
        </div>
    );
};

export default Forum;
