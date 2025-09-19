import { Check, X } from "react-feather";
import Modal from "../../Elements/Modal";
import { router } from "@inertiajs/react";
import { Toast } from "../../../utils/toast";
import { useState } from "react";

const ApprovalModal = ({
    isOpen,
    onClose,
    data,
    showApprovalAnswer,
    setShowApprovalAnswer,
    selectUserAnswer,
    setSelectUserAnswer,
    auth,
}) => {
    const [showDeclineModal, setShowDeclineModal] = useState(false);
    const [declineReason, setDeclineReason] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    const handleApproval = (userId, packageId) => {
        const formData = new FormData();

        formData.append("user_id", userId);
        formData.append("package_id", packageId);
        // formData.append("_method", "PUT");

        console.log("FormData contents:");
        for (let [key, value] of formData.entries()) {
            console.log(key, value);
        }

        router.post(`/admin/tracerstudy/approve`, formData, {
            onSuccess: () => {
                console.log("Berhasil approve paket!");
                Toast.fire({
                    icon: "success",
                    title: "Berhasil approve data!",
                });
            },
            onError: (errors) => {
                console.error(errors);
                // Tampilkan error ke user
                Toast.fire({
                    icon: "error",
                    title: "Data gagal diperbarui!",
                });
            },
        });
    };

    const handleDecline = () => {
        if (!declineReason || !selectedUser) return;

        const formData = new FormData();
        formData.append("user_id", selectedUser.user_id);
        formData.append("package_id", selectedUser.package_id);
        formData.append("reason", declineReason);

        router.post("/admin/tracerstudy/decline", formData, {
            onSuccess: () => {
                Toast.fire({
                    icon: "success",
                    title: "Jawaban berhasil ditolak!",
                });
                setShowDeclineModal(false);
                setDeclineReason("");
                setSelectedUser(null);
            },
            onError: () => {
                Toast.fire({
                    icon: "error",
                    title: "Gagal menolak jawaban.",
                });
            },
        });
    };

    return (
        <>
            <Modal
                isModalOpen={isOpen}
                onClose={onClose}
                modalStyle="max-w-3xl"
            >
                <h2 className="text-lg font-bold mb-1">
                    Persetujuan Tracer Study
                </h2>
                <p className="text-gray-500 italic">
                    Periksa jawaban tracer study dari alumni atau perusahaan
                    secara saksama sebelum memberikan persetujuan atau
                    penolakan.
                </p>

                <div className="mt-7">
                    {!showApprovalAnswer ? (
                        data.length > 0 ? (
                            data?.map((item, index) => (
                                <div
                                    className="flex flex-row bg-white shadow-md rounded-lg p-4 mb-4"
                                    key={index}
                                >
                                    <div>
                                        <h5 className="font-semibold text-lg text-gray-800">
                                            {item.user.name} -{" "}
                                            {item.user.roles.includes("alumni")
                                                ? "Alumni"
                                                : "Perusahaan"}
                                        </h5>
                                        <div className="mb-2">
                                            <p className="text-sm text-gray-500">
                                                Tanggal Pengajuan:{" "}
                                                <span className="font-semibold">
                                                    {item.submission_date}
                                                </span>
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Status:{" "}
                                                <span className="text-green-600">
                                                    {item.status}
                                                </span>
                                            </p>
                                        </div>
                                        <button
                                            className="btn btn-outline"
                                            onClick={() => {
                                                setSelectUserAnswer(
                                                    item.answers
                                                );
                                                setShowApprovalAnswer(true);
                                            }}
                                        >
                                            Lihat Jawaban
                                        </button>
                                    </div>

                                    {/* Button container */}
                                    <div className="ml-auto flex items-center gap-2">
                                        <button
                                            onClick={() =>
                                                handleApproval(
                                                    item.user.id,
                                                    item.package_id
                                                )
                                            }
                                            className={`w-10 h-10 border-2 border-green-600 bg-green-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-green-200 ${
                                                !auth?.permissions?.includes(
                                                    "acc or reject tracer"
                                                )
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }`}
                                            disabled={
                                                !auth?.permissions?.includes(
                                                    "acc or reject tracer"
                                                )
                                            }
                                        >
                                            <Check className="text-green-600" />
                                        </button>
                                        <button
                                            onClick={() => {
                                                setSelectedUser({
                                                    user_id: item.user.id,
                                                    package_id: item.package_id,
                                                });
                                                setShowDeclineModal(true);
                                            }}
                                            className={`w-10 h-10 border-2 border-red-600 bg-red-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-200 ${
                                                !auth?.permissions?.includes(
                                                    "acc or reject tracer"
                                                )
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }`}
                                            disabled={
                                                !auth.permissions.includes(
                                                    "acc or reject tracer"
                                                )
                                            }
                                        >
                                            <X className="text-red-600" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 italic">
                                Belum ada pengajuan tracer study untuk ditinjau.
                            </p>
                        )
                    ) : (
                        <>
                            {selectUserAnswer?.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-xl shadow border p-4 space-y-2 mb-4"
                                >
                                    <p className="text-lg font-semibold text-gray-800">
                                        {index + 1}. {item.question}
                                    </p>
                                    <p className="text-gray-500">
                                        Jawaban :{" "}
                                        <span className="italic">
                                            {item.answer}
                                        </span>
                                    </p>
                                </div>
                            ))}

                            <button
                                className="mt-6 text-sm text-blue-600 hover:underline cursor-pointer"
                                onClick={() => {
                                    setShowApprovalAnswer(false);
                                    setSelectUserAnswer(null);
                                }}
                            >
                                ← Kembali ke daftar pengajuan tracer study
                            </button>
                        </>
                    )}
                </div>
            </Modal>

            <Modal
                isModalOpen={showDeclineModal}
                onClose={() => setShowDeclineModal(false)}
                modalStyle="max-w-md"
            >
                <h2 className="text-lg font-semibold mb-3">Alasan Penolakan</h2>
                <textarea
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                    rows="4"
                    placeholder="Tuliskan alasan kenapa jawaban ditolak..."
                    value={declineReason}
                    onChange={(e) => setDeclineReason(e.target.value)}
                ></textarea>

                <div className="flex justify-end mt-4 gap-2">
                    <button
                        onClick={() => setShowDeclineModal(false)}
                        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm"
                    >
                        Batal
                    </button>
                    <button
                        onClick={handleDecline}
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                    >
                        Tolak Jawaban
                    </button>
                </div>
            </Modal>
        </>
    );
};

export default ApprovalModal;
