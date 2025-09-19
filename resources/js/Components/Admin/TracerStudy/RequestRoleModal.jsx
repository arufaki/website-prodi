import { useState } from "react";
import Modal from "../../Elements/Modal";
import {
    CheckCircle,
    XCircle,
    Download,
    User,
    Calendar,
    GraduationCap,
    FileText,
} from "lucide-react";
import { router } from "@inertiajs/react";
import dayjs from "dayjs";
import "dayjs/locale/id";

const RequestRoleModal = ({ isOpen, onClose, requestRoles }) => {
    const [expandedItem, setExpandedItem] = useState(null);
    const [isRejecting, setIsRejecting] = useState(false);
    const [rejectionReason, setRejectionReason] = useState("");
    const [processing, setProcessing] = useState(false);

    const handleAccept = (requestRoleId) => {
        setProcessing(true);
        router.post(
            `/user/tracerstudy/${requestRoleId}`,
            {
                _method: "PUT",
                status: "approved",
            },
            {
                onSuccess: () => {
                    setProcessing(false);
                    setExpandedItem(null);
                },
                onError: () => {
                    setProcessing(false);
                },
            }
        );
    };

    const handleReject = (requestRoleId) => {
        if (!rejectionReason.trim()) {
            alert("Mohon masukkan alasan penolakan");
            return;
        }

        setProcessing(true);
        router.post(
            `/user/tracerstudy/${requestRoleId}`,
            {
                _method: "PUT",
                status: "rejected",
                rejection_reason: rejectionReason,
            },
            {
                onSuccess: () => {
                    setIsRejecting(false);
                    setRejectionReason("");
                    setProcessing(false);
                    setExpandedItem(null);
                },
                onError: () => {
                    setProcessing(false);
                },
            }
        );
    };

    const formatDate = (dateString) => {
        dayjs.locale("id");
        return dayjs(dateString).format("DD MMMM YYYY, HH:mm");
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            pending: {
                bg: "bg-yellow-100",
                text: "text-yellow-800",
                label: "Menunggu",
            },
            approved: {
                bg: "bg-green-100",
                text: "text-green-800",
                label: "Disetujui",
            },
            rejected: {
                bg: "bg-red-100",
                text: "text-red-800",
                label: "Ditolak",
            },
        };

        const config = statusConfig[status] || statusConfig.pending;

        return (
            <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}
            >
                {config.label}
            </span>
        );
    };

    if (!requestRoles || requestRoles.length === 0) {
        return (
            <Modal
                isModalOpen={isOpen}
                onClose={onClose}
                title="Request Role Alumni"
                modalStyle="max-w-4xl"
            >
                <div className="text-center py-8">
                    <p className="text-gray-500">
                        Tidak ada request role alumni
                    </p>
                </div>
            </Modal>
        );
    }

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            title={`Request Role Alumni (${requestRoles.length})`}
            modalStyle="max-w-5xl"
        >
            <div className="space-y-4">
                {requestRoles.map((requestRole, index) => (
                    <div
                        key={requestRole.id}
                        className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                        {/* Header Row */}
                        <div
                            className="bg-gray-50 p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors duration-200"
                            onClick={() =>
                                setExpandedItem(
                                    expandedItem === requestRole.id
                                        ? null
                                        : requestRole.id
                                )
                            }
                        >
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-gray-500" />
                                    <span className="font-medium">
                                        {requestRole.nim}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <GraduationCap className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm text-gray-600">
                                        {requestRole.study_program}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm text-gray-600">
                                        {formatDate(requestRole.created_at)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {getStatusBadge(requestRole.status)}
                                <div
                                    className="transform transition-transform duration-200"
                                    style={{
                                        transform:
                                            expandedItem === requestRole.id
                                                ? "rotate(180deg)"
                                                : "rotate(0deg)",
                                    }}
                                >
                                    <svg
                                        className="w-5 h-5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Expanded Content */}
                        {expandedItem === requestRole.id && (
                            <div className="p-6 space-y-6 bg-white">
                                {/* Data Mahasiswa */}
                                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                    <h5 className="font-semibold mb-3">
                                        Informasi Mahasiswa
                                    </h5>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3">
                                            <User className="w-5 h-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-600">
                                                    NIM
                                                </p>
                                                <p className="font-semibold">
                                                    {requestRole.nim}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <GraduationCap className="w-5 h-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-600">
                                                    Fakultas
                                                </p>
                                                <p className="font-semibold">
                                                    {requestRole.faculty}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <FileText className="w-5 h-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-600">
                                                    Program Studi
                                                </p>
                                                <p className="font-semibold">
                                                    {requestRole.study_program}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <Calendar className="w-5 h-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-600">
                                                    Tahun Lulus
                                                </p>
                                                <p className="font-semibold">
                                                    {
                                                        requestRole.graduation_year
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Dokumen Bukti */}
                                {requestRole.document_proof && (
                                    <div className="border rounded-lg p-4">
                                        <h5 className="font-semibold mb-3 flex items-center gap-2">
                                            <Download className="w-4 h-4" />
                                            Dokumen Bukti
                                        </h5>
                                        <div className="flex items-center justify-between bg-gray-50 rounded p-3">
                                            <div className="flex items-center gap-3">
                                                <FileText className="w-8 h-8 text-blue-500" />
                                                <div>
                                                    <p className="font-medium text-sm">
                                                        {requestRole.document_proof
                                                            .split("/")
                                                            .pop()}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        Dokumen bukti alumni
                                                    </p>
                                                </div>
                                            </div>
                                            <a
                                                href={`/storage/${requestRole.document_proof}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition-colors duration-200"
                                            >
                                                Lihat
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {/* Rejection Reason (jika ada) */}
                                {requestRole.status === "rejected" &&
                                    requestRole.rejection_reason && (
                                        <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                                            <h5 className="font-semibold mb-2 text-red-800">
                                                Alasan Penolakan
                                            </h5>
                                            <p className="text-red-700">
                                                {requestRole.rejection_reason}
                                            </p>
                                        </div>
                                    )}

                                {/* Form Reject */}
                                {isRejecting &&
                                    expandedItem === requestRole.id && (
                                        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                            <h5 className="font-semibold mb-3">
                                                Alasan Penolakan
                                            </h5>
                                            <textarea
                                                value={rejectionReason}
                                                onChange={(e) =>
                                                    setRejectionReason(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Masukkan alasan penolakan..."
                                                className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                                                rows="4"
                                            />
                                        </div>
                                    )}

                                {/* Action Buttons */}
                                {requestRole.status === "pending" && (
                                    <div className="flex gap-3 pt-4 border-t">
                                        {!isRejecting ||
                                        expandedItem !== requestRole.id ? (
                                            <>
                                                <button
                                                    onClick={() =>
                                                        handleAccept(
                                                            requestRole.id
                                                        )
                                                    }
                                                    disabled={processing}
                                                    className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                    {processing
                                                        ? "Memproses..."
                                                        : "Setujui"}
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setIsRejecting(true);
                                                        setExpandedItem(
                                                            requestRole.id
                                                        );
                                                    }}
                                                    disabled={processing}
                                                    className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                    Tolak
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    onClick={() => {
                                                        setIsRejecting(false);
                                                        setRejectionReason("");
                                                    }}
                                                    disabled={processing}
                                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                                >
                                                    Batal
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleReject(
                                                            requestRole.id
                                                        )
                                                    }
                                                    disabled={
                                                        processing ||
                                                        !rejectionReason.trim()
                                                    }
                                                    className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                    {processing
                                                        ? "Memproses..."
                                                        : "Konfirmasi Tolak"}
                                                </button>
                                            </>
                                        )}
                                    </div>
                                )}

                                {/* Info jika sudah diproses */}
                                {requestRole.status !== "pending" && (
                                    <div className="text-center py-4 text-gray-600">
                                        <p>
                                            Request ini sudah diproses pada{" "}
                                            {formatDate(requestRole.updated_at)}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </Modal>
    );
};

export default RequestRoleModal;
