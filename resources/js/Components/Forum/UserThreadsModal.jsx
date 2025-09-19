import Modal from "../Elements/Modal";
import ThreadItem from "./ThreadItem";

const UserThreadsModal = ({ isOpen, onClose, stuckThreads = [] }) => {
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

    // Format data thread
    const formattedThreads = stuckThreads.map((thread) => ({
        ...thread,
        time: formatDate(thread.created_at),
        categoryColor:
            thread.status === "declined"
                ? "border-red-500"
                : "border-yellow-500",
        comments: thread.posts?.length || 0,
        following: false,
        profile: thread.user?.name?.charAt(0) || "A",
    }));

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            title="Diskusi Anda"
            modalStyle="max-w-4xl"
        >
            <div className="space-y-4">
                {formattedThreads.length > 0 ? (
                    <>
                        {formattedThreads.map((thread) => (
                            <div key={thread.id} className="relative">
                                <ThreadItem thread={thread} />
                                <div className="absolute top-2 right-2">
                                    {thread.status === "pending" ? (
                                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                                            Menunggu Persetujuan
                                        </span>
                                    ) : thread.status === "declined" ? (
                                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">
                                            Ditolak
                                        </span>
                                    ) : null}
                                </div>
                            </div>
                        ))}
                    </>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        Belum ada diskusi yang dibuat
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default UserThreadsModal;
