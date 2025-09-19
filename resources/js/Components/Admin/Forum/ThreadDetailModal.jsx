import { useState } from "react";
import Modal from "@/Components/Elements/Modal";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const ThreadDetailModal = ({ thread, isOpen, onClose, onAccept, onReject, auth }) => {
    const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

    const handleAccept = () => {
        onAccept();
        setIsAcceptModalOpen(false);
    };

    const handleReject = () => {
        onReject();
        setIsRejectModalOpen(false);
    };

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            title="Detail Thread"
            modalStyle="max-w-4xl max-h-[90vh] overflow-y-auto"
        >
            <div className="p-6">
                {/* Header dengan informasi user */}
                <div className="mb-6 pb-4 border-b">
                    <div className="flex items-center gap-4">
                        <img
                            src={thread.user.avatar}
                            alt={thread.user.name}
                            className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                            <h3 className="font-semibold text-gray-800">
                                {thread.user.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                                {format(
                                    new Date(thread.created_at),
                                    "d MMMM yyyy 'pukul' HH:mm",
                                    { locale: id }
                                )}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Konten Thread */}
                <div className="space-y-4">
                    <div>
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                            {thread.category}
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900">
                        {thread.title}
                    </h2>

                    {thread.image && (
                        <div className="my-4">
                            <img
                                src={`/storage/${thread.image}`}
                                alt={thread.title}
                                className="w-full h-auto rounded-lg object-cover max-h-96"
                            />
                        </div>
                    )}

                    <div className="prose max-w-none">
                        <p className="text-gray-700 whitespace-pre-line">
                            {thread.content}
                        </p>
                    </div>
                </div>

                {/* Tombol Aksi */}
                <div className="mt-6 pt-4 border-t flex gap-4 justify-end">
                    <button
                        onClick={() => setIsRejectModalOpen(true)}
                        className={`px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors ${
                            !auth.permissions.includes("acc or reject thread")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("acc or reject thread")}
                    >
                        Tolak
                    </button>
                    <button
                        onClick={() => setIsAcceptModalOpen(true)}
                        className={`px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors ${
                            !auth.permissions.includes("acc or reject thread")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("acc or reject thread")}
                    >
                        Terima
                    </button>
                </div>
            </div>

            {/* Modal Konfirmasi Terima */}
            <Modal
                isModalOpen={isAcceptModalOpen}
                onClose={() => setIsAcceptModalOpen(false)}
                title="Konfirmasi Terima Thread"
                modalStyle="max-w-md h-fit"
            >
                <div className="p-4">
                    <p className="text-gray-700 mb-6">
                        Yakin ingin menerima thread ini?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button
                            onClick={() => setIsAcceptModalOpen(false)}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleAccept}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                            Ya, lanjutkan
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Modal Konfirmasi Tolak */}
            <Modal
                isModalOpen={isRejectModalOpen}
                onClose={() => setIsRejectModalOpen(false)}
                title="Konfirmasi Tolak Thread"
                modalStyle="max-w-md h-fit"
            >
                <div className="p-4">
                    <p className="text-gray-700 mb-6">
                        Yakin ingin menolak thread ini?
                    </p>
                    <div className="flex justify-end gap-4">
                        <button
                            onClick={() => setIsRejectModalOpen(false)}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800"
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleReject}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                            Ya, lanjutkan
                        </button>
                    </div>
                </div>
            </Modal>
        </Modal>
    );
};

export default ThreadDetailModal;
