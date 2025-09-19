import React, { useState } from "react";
import banner from "../../../../public/assets/images/banner/banner.webp";
import radius from "../../../../public/assets/images/banner/radius.webp";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "../../../css/banner.css";
import { router } from "@inertiajs/react";
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Clock,
    AlertCircle,
} from "react-feather";
import AnnouncementModal from "../Pengumuman/AnnouncementModal";

const HeroSection = ({ banners, announcements }) => {
    const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Fungsi untuk membuka modal detail pengumuman
    const openAnnouncementModal = (announcement) => {
        setSelectedAnnouncement(announcement);
        setIsModalOpen(true);
    };

    // Fungsi untuk menutup modal
    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedAnnouncement(null);
    };

    // Fungsi untuk menghilangkan HTML tags dari content
    const stripHtml = (html) => {
        const tmp = document.createElement("DIV");
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || "";
    };

    // Fungsi untuk memformat tanggal
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    // Fungsi untuk mendapatkan warna berdasarkan priority
    const getPriorityColor = (priority) => {
        switch (priority) {
            case "high":
                return "bg-red-100 text-red-800 border-red-200";
            case "medium":
                return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "low":
                return "bg-green-100 text-green-800 border-green-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    // Fungsi untuk mendapatkan ikon priority
    const getPriorityIcon = (priority) => {
        switch (priority) {
            case "high":
                return <AlertCircle className="w-4 h-4" />;
            case "medium":
                return <Clock className="w-4 h-4" />;
            case "low":
                return <Calendar className="w-4 h-4" />;
            default:
                return <Calendar className="w-4 h-4" />;
        }
    };

    return (
        <section className="w-full">
            <div className="flex flex-col lg:flex-row min-h-[800px]">
                {/* Banner Section - Kiri */}
                <div className="w-full lg:w-2/3 relative bg-gray-50">
                    <Swiper
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        loop={true}
                        pagination={{
                            el: ".swiper-pagination-custom",
                            clickable: true,
                            dynamicBullets: false,
                            renderBullet: (index, className) => {
                                return `<span class="${className} w-4 h-4 inline-block mx-1 rounded-full bg-gray-400 opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer"></span>`;
                            },
                        }}
                        navigation={{ prevEl: ".prev", nextEl: ".next" }}
                        modules={[Pagination, Autoplay, Navigation]}
                        className="mySwiper w-full h-full lg:rounded-tr-[50px] lg:rounded-br-[50px]"
                        onSwiper={(swiper) => {
                            // Force pagination update after swiper initialization
                            setTimeout(() => {
                                if (swiper.pagination) {
                                    swiper.pagination.render();
                                    swiper.pagination.update();
                                }
                            }, 100);
                        }}
                    >
                        {banners.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="w-full h-[800px] lg:h-[800px] overflow-hidden">
                                    <img
                                        src={`/storage/${item.image}`}
                                        alt={`Image ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Controls */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-lg">
                        <ArrowLeft
                            className="prev cursor-pointer text-gray-600 hover:text-[#FBAC01] transition-colors duration-300 mr-4"
                            size={50}
                        />
                        <div className="swiper-pagination-custom flex justify-center gap-2"></div>
                        <ArrowRight
                            className="next cursor-pointer text-gray-600 hover:text-[#FBAC01] transition-colors duration-300 ml-4"
                            size={50}
                        />
                    </div>
                </div>

                {/* Announcements Section - Kanan */}
                <div className="w-full lg:w-1/3 bg-gray-50 p-6 lg:p-8 h-[800px]">
                    <div className="h-full flex flex-col">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-[#FBAC01] pb-3">
                            📢 Pengumuman Terbaru
                        </h2>

                        <div className="space-y-4 flex-1 overflow-y-auto pr-2">
                            {announcements.map((announcement, index) => (
                                <div
                                    key={announcement.id}
                                    className="bg-white rounded-lg shadow-md p-5 border-l-4 border-[#FBAC01] hover:shadow-lg transition-shadow duration-300"
                                >
                                    {/* Priority Badge */}
                                    <div className="flex items-center justify-between mb-3">
                                        <span
                                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                                                announcement.priority
                                            )}`}
                                        >
                                            {getPriorityIcon(
                                                announcement.priority
                                            )}
                                            {announcement.priority.toUpperCase()}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {formatDate(
                                                announcement.created_at
                                            )}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="font-semibold text-gray-800 mb-2 text-sm leading-tight">
                                        {announcement.title}
                                    </h3>

                                    {/* Content Preview */}
                                    <p className="text-xs text-gray-600 mb-3 line-clamp-3">
                                        {stripHtml(
                                            announcement.content
                                        ).substring(0, 150)}
                                        {stripHtml(announcement.content)
                                            .length > 150 && "..."}
                                    </p>

                                    {/* Date Range */}
                                    {announcement.start_date && (
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <Calendar className="w-3 h-3" />
                                            <span>
                                                {formatDate(
                                                    announcement.start_date
                                                )}
                                                {announcement.finish_date &&
                                                    ` - ${formatDate(
                                                        announcement.finish_date
                                                    )}`}
                                            </span>
                                        </div>
                                    )}

                                    {/* Read More Link */}
                                    <div className="mt-3 pt-3 border-t border-gray-100">
                                        <button
                                            className="text-[#FBAC01] cursor-pointer text-xs font-medium hover:text-orange-600 transition-colors duration-300"
                                            onClick={() =>
                                                openAnnouncementModal(
                                                    announcement
                                                )
                                            }
                                        >
                                            Baca Selengkapnya →
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {announcements.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                    <p>Belum ada pengumuman terbaru</p>
                                </div>
                            )}
                        </div>

                        {/* View All Link */}
                        {announcements.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-gray-200 text-center flex-shrink-0">
                                <button
                                    className="text-[#FBAC01] font-medium hover:text-orange-600 transition-colors duration-300 cursor-pointer"
                                    onClick={() => router.visit("/pengumuman")}
                                >
                                    Lihat Semua Pengumuman →
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal Detail Pengumuman */}
            <AnnouncementModal
                isOpen={isModalOpen}
                onClose={closeModal}
                announcement={selectedAnnouncement}
            />
        </section>
    );
};

export default HeroSection;
