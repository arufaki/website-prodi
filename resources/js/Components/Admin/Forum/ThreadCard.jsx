import { useState } from "react";
import { router } from "@inertiajs/react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import ThreadDetailModal from "./ThreadDetailModal";

const ThreadCard = ({ thread, auth }) => {
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    const handleAccept = () => {
        router.post(`/admin/forum-thread/${thread.id}`, {
            _method: "PUT",
            status: "approved",
        });
    };

    const handleReject = () => {
        router.post(`/admin/forum-thread/${thread.id}`, {
            _method: "PUT",
            status: "rejected",
        });
    };

    return (
        <>
            <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4">
                <div className="flex items-start gap-4">
                    <img
                        src={thread.user.avatar}
                        alt={thread.user.name}
                        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="font-medium text-gray-900 truncate">
                                {thread.user.name}
                            </h3>
                            <span className="text-sm text-gray-500">
                                {format(
                                    new Date(thread.created_at),
                                    "d MMM yyyy",
                                    { locale: id }
                                )}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">
                                {thread.category}
                            </span>
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                            {thread.title}
                        </h4>
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                            {thread.content}
                        </p>
                        <button
                            onClick={() => setIsDetailModalOpen(true)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                            Lihat Detail
                        </button>
                    </div>
                </div>
            </div>

            <ThreadDetailModal
                thread={thread}
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                onAccept={handleAccept}
                onReject={handleReject}
                auth={auth}
            />
        </>
    );
};

export default ThreadCard;
