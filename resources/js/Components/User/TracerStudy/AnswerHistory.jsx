import { useState } from "react";
import Modal from "../../Elements/Modal";

const AnswerHistory = ({ isOpen, onClose, selectHistory, status }) => {
    const [showAnswers, setShowAnswers] = useState(false);

    if (
        !selectHistory ||
        !selectHistory.submissions ||
        selectHistory.submissions.length === 0
    )
        return null;

    const isDeclined = status === "declined";
    const isApproved = status === "approved";
    const declineReason = selectHistory.description?.decline_reason;

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            modalStyle="max-w-3xl"
            title="Riwayat Jawaban"
        >
            {isDeclined && (
                <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg mb-4">
                    <p className="font-semibold">Jawaban kamu ditolak.</p>
                    <p className="text-sm mt-1 italic">
                        Alasan: {declineReason || "-"}
                    </p>
                    <p className="text-sm mt-3">
                        Silakan isi kembali tracer study dengan jawaban yang
                        lebih relevan.
                    </p>

                    {!showAnswers && (
                        <button
                            className="text-blue-600 hover:underline text-sm mt-3 cursor-pointer"
                            onClick={() => setShowAnswers(true)}
                        >
                            Lihat Jawaban
                        </button>
                    )}
                </div>
            )}

            {isApproved && (
                <div className="bg-green-100 border border-green-300 text-green-700 p-4 rounded-lg mb-4">
                    <p className="font-semibold">
                        Jawaban kamu telah disetujui.
                    </p>
                </div>
            )}

            {(showAnswers || !isDeclined) && (
                <div className="mt-4">
                    {selectHistory.submissions.map((submission, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow border p-4 space-y-2 mb-4"
                        >
                            <p className="text-lg font-semibold text-gray-800">
                                {index + 1}.{" "}
                                {submission.question?.question_text ||
                                    "Pertanyaan tidak ditemukan"}
                            </p>
                            <p className="text-gray-500">
                                Jawaban:{" "}
                                <span className="italic">
                                    {submission.answer || "-"}
                                </span>
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </Modal>
    );
};

export default AnswerHistory;
