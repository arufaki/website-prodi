import { Head } from "@inertiajs/react";
import Parallax from "../Components/Elements/Parallax";
import radius from "/public/assets/images/banner/radius.webp";
import { useState } from "react";
import dayjs from "dayjs";
import AnnouncementModal from "../Components/Pengumuman/AnnouncementModal";

function stripHtml(html) {
    if (!html) return "";
    return html.replace(/<[^>]+>/g, "");
}

const priorityOrder = { high: 1, medium: 2, low: 3 };

const Pengumuman = ({ announcements }) => {
    const [selected, setSelected] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filter, setFilter] = useState("all");
    const [searchValue, setSearchValue] = useState("");

    const openModal = (item) => {
        setSelected(item);
        setIsModalOpen(true);
    };

    let displayed = announcements || [];
    // Filter by search
    if (searchValue) {
        const search = searchValue.toLowerCase();
        displayed = displayed.filter(
            (item) =>
                (item.title && item.title.toLowerCase().includes(search)) ||
                (item.content &&
                    stripHtml(item.content).toLowerCase().includes(search))
        );
    }
    // Filter by priority
    if (filter === "priority") {
        displayed = [...displayed].sort((a, b) => {
            return (
                (priorityOrder[a.priority] || 4) -
                (priorityOrder[b.priority] || 4)
            );
        });
    }

    return (
        <>
            <Head title="Pengumuman" />
            <div className="min-h-screen bg-gray-50">
                <Parallax
                    img={radius}
                    title="PENGUMUMAN"
                    search={true}
                    onSearch={setSearchValue}
                    searchValue={searchValue}
                />
                {/* Tabs */}
                <div className="max-w-3xl mx-auto px-4 py-10">
                    <div className="flex gap-8 border-b border-gray-200 mb-6">
                        <button
                            className={`pb-2 cursor-pointer ${
                                filter === "all"
                                    ? "border-b-2 border-blue-600 font-semibold text-gray-900"
                                    : "text-gray-400"
                            }`}
                            onClick={() => setFilter("all")}
                        >
                            Semua
                        </button>
                        <button
                            className={`pb-2 cursor-pointer ${
                                filter === "priority"
                                    ? "border-b-2 border-blue-600 font-semibold text-gray-900"
                                    : "text-gray-400"
                            }`}
                            onClick={() => setFilter("priority")}
                        >
                            Prioritas
                        </button>
                    </div>
                    {/* List Pengumuman */}
                    <div className="flex flex-col gap-8">
                        {displayed && displayed.length > 0 ? (
                            displayed.map((item, idx) => (
                                <button
                                    key={idx}
                                    className="flex gap-4 md:gap-8 text-left hover:bg-gray-100 rounded-lg p-3 transition cursor-pointer"
                                    onClick={() => openModal(item)}
                                >
                                    {/* Tanggal */}
                                    <div className="w-20 flex-shrink-0 text-right md:text-left">
                                        <div className="text-xs text-gray-400 leading-tight">
                                            {dayjs(item.start_date).format(
                                                "DD MMM YYYY"
                                            )}
                                        </div>
                                        {item.finish_date &&
                                            item.finish_date !==
                                                item.start_date && (
                                                <div className="text-xs text-gray-400 leading-tight">
                                                    s/d{" "}
                                                    {dayjs(
                                                        item.finish_date
                                                    ).format("DD MMM YYYY")}
                                                </div>
                                            )}
                                        <div
                                            className={`text-xs mt-1 font-semibold ${
                                                item.priority === "high"
                                                    ? "text-red-500"
                                                    : item.priority === "medium"
                                                    ? "text-yellow-500"
                                                    : "text-green-500"
                                            }`}
                                        >
                                            {item.priority?.toUpperCase()}
                                        </div>
                                    </div>
                                    {/* Konten */}
                                    <div className="flex-1">
                                        <div className="font-semibold text-gray-900 text-base md:text-lg mb-1">
                                            {item.title}
                                        </div>
                                        <div className="text-gray-400 text-sm md:text-base line-clamp-2">
                                            {stripHtml(item.content)}
                                        </div>
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="text-center text-gray-400">
                                Belum ada pengumuman.
                            </div>
                        )}
                    </div>
                </div>
                {/* Modal Detail Pengumuman */}
                <AnnouncementModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    announcement={selected}
                />
            </div>
        </>
    );
};

export default Pengumuman;
