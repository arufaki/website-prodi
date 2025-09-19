import Modal from "../../Elements/Modal";

// src/components/QuestionModal.jsx
const QuestionModal = ({
    isOpen,
    onClose,
    selectedQuestions,
    selectedQuestion,
    setSelectedQuestion,
    showAnswers,
    setShowAnswers,
}) => {
    return (
        <Modal isModalOpen={isOpen} onClose={onClose} modalStyle="max-w-2xl">
            <div className="p-6">
                {!showAnswers ? (
                    <>
                        <h2 className="text-lg font-bold mb-1">
                            {selectedQuestions?.name} -{" "}
                            {selectedQuestions?.year}
                        </h2>
                        <p className="mb-2">
                            Tipe Responden :{" "}
                            {selectedQuestions?.respondent_type}
                        </p>
                        <div className="space-y-6 min-h-screen overflow-y-auto">
                            {selectedQuestions?.questions?.map(
                                (question, index) => (
                                    <div
                                        key={question.id}
                                        className="bg-white rounded-xl shadow border p-4 space-y-2"
                                    >
                                        <h3 className="text-base font-semibold text-gray-800">
                                            {index + 1}.{" "}
                                            {question.question_text}
                                        </h3>
                                        {question.options?.length > 0 && (
                                            <ul className="list-disc list-inside text-sm text-gray-700">
                                                {question.options.map(
                                                    (option) => (
                                                        <li key={option.id}>
                                                            {option.option_text}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        )}

                                        <p className="text-gray-500 italic">
                                            Sudah dijawab:{" "}
                                            {question.answers.length}
                                        </p>

                                        <button
                                            className="text-blue-600 hover:underline text-sm mt-3 cursor-pointer"
                                            onClick={() => {
                                                setSelectedQuestion(question);
                                                setShowAnswers(true);
                                            }}
                                        >
                                            Lihat Jawaban
                                        </button>
                                    </div>
                                )
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        <h2 className="text-lg font-bold mb-4">
                            {selectedQuestion?.question_text}
                        </h2>

                        <div className="space-y-4 max-h-[400px] overflow-y-auto">
                            {selectedQuestion?.answers?.length > 0 ? (
                                selectedQuestion.answers.map(
                                    (answer, index) => (
                                        <div
                                            key={index}
                                            className="bg-gray-100 p-3 rounded-md shadow-sm"
                                        >
                                            <p className="font-semibold">
                                                {answer.user.name ?? "Anonim"} (
                                                {answer.user?.email ?? "–"})
                                            </p>
                                            <p className="text-sm text-gray-700">
                                                Jawaban: {answer.answer}
                                            </p>
                                        </div>
                                    )
                                )
                            ) : (
                                <p className="text-gray-500 italic">
                                    Belum ada jawaban untuk pertanyaan ini.
                                </p>
                            )}
                        </div>

                        <button
                            className="mt-6 text-sm text-blue-600 hover:underline cursor-pointer"
                            onClick={() => {
                                setShowAnswers(false);
                                setSelectedQuestion(null);
                            }}
                        >
                            ← Kembali ke daftar pertanyaan
                        </button>
                    </>
                )}
            </div>
        </Modal>
    );
};

export default QuestionModal;
