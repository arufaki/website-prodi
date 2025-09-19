import React from "react";
import Modal from "../Elements/Modal";
import dayjs from "dayjs";
import { Calendar, Clock, AlertTriangle, Bell } from "react-feather";

const AnnouncementModal = ({ isOpen, onClose, announcement }) => {
    if (!announcement) return null;

    // Fungsi untuk mendapatkan konfigurasi priority
    const getPriorityConfig = (priority) => {
        switch (priority) {
            case "high":
                return {
                    color: "from-red-500 to-red-600",
                    bgColor: "bg-red-50",
                    textColor: "text-red-700",
                    borderColor: "border-red-200",
                    icon: <AlertTriangle className="w-4 h-4" />,
                    label: "PRIORITAS TINGGI",
                };
            case "medium":
                return {
                    color: "from-yellow-500 to-orange-500",
                    bgColor: "bg-yellow-50",
                    textColor: "text-yellow-700",
                    borderColor: "border-yellow-200",
                    icon: <Clock className="w-4 h-4" />,
                    label: "PRIORITAS SEDANG",
                };
            case "low":
                return {
                    color: "from-green-500 to-green-600",
                    bgColor: "bg-green-50",
                    textColor: "text-green-700",
                    borderColor: "border-green-200",
                    icon: <Bell className="w-4 h-4" />,
                    label: "PRIORITAS RENDAH",
                };
            default:
                return {
                    color: "from-gray-500 to-gray-600",
                    bgColor: "bg-gray-50",
                    textColor: "text-gray-700",
                    borderColor: "border-gray-200",
                    icon: <Bell className="w-4 h-4" />,
                    label: "PENGUMUMAN",
                };
        }
    };

    const priorityConfig = getPriorityConfig(announcement.priority);

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            title={announcement.title}
            modalStyle="max-w-3xl h-fit flex flex-col justify-center items-center mx-auto my-auto"
        >
            <div className="relative">
                {/* Header dengan Gradient */}
                <div
                    className={`bg-gradient-to-r ${priorityConfig.color} rounded-t-lg p-6 text-white relative overflow-hidden`}
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full transform translate-x-16 -translate-y-16"></div>
                        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full transform -translate-x-12 translate-y-12"></div>
                    </div>

                    {/* Content Header */}
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-3">
                            {priorityConfig.icon}
                            <span className="text-sm font-semibold tracking-wide">
                                {priorityConfig.label}
                            </span>
                        </div>
                        <h2 className="text-xl font-bold leading-tight mb-4">
                            {announcement.title}
                        </h2>

                        {/* Date Info */}
                        <div className="flex items-center gap-2 text-white/90">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">
                                {dayjs(announcement.start_date).format(
                                    "DD MMMM YYYY"
                                )}
                                {announcement.finish_date &&
                                    announcement.finish_date !==
                                        announcement.start_date && (
                                        <>
                                            <span className="mx-2">•</span>
                                            sampai dengan{" "}
                                            {dayjs(
                                                announcement.finish_date
                                            ).format("DD MMMM YYYY")}
                                        </>
                                    )}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="bg-white p-6 rounded-b-lg">
                    {/* Priority Badge */}
                    <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${priorityConfig.bgColor} ${priorityConfig.textColor} ${priorityConfig.borderColor} border mb-6`}
                    >
                        {priorityConfig.icon}
                        {announcement.priority?.toUpperCase()}
                    </div>

                    {/* Content */}
                    <div
                        className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{
                            __html: announcement.content,
                        }}
                        style={{
                            fontSize: "16px",
                            lineHeight: "1.7",
                        }}
                    />

                    {/* Footer dengan informasi tambahan */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div className="text-sm text-gray-500">
                                <span className="font-medium">
                                    Dipublikasikan:
                                </span>{" "}
                                {dayjs(announcement.created_at).format(
                                    "DD MMMM YYYY, HH:mm"
                                )}{" "}
                                WIB
                            </div>
                            {announcement.updated_at !==
                                announcement.created_at && (
                                <div className="text-sm text-gray-500">
                                    <span className="font-medium">
                                        Diperbarui:
                                    </span>{" "}
                                    {dayjs(announcement.updated_at).format(
                                        "DD MMMM YYYY, HH:mm"
                                    )}{" "}
                                    WIB
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default AnnouncementModal;
