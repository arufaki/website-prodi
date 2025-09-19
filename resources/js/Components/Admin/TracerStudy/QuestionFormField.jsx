import InputField from "../../Elements/InputField";
import SelectField from "../../Elements/SelectField";

const inputTypeOptions = [
    { value: "text", label: "Text" },
    { value: "textarea", label: "Textarea" },
    { value: "number", label: "Number" },
    { value: "select", label: "Select" },
    { value: "radio", label: "Radio" },
];

const QuestionFormField = ({
    question,
    index,
    errors,
    handleQuestionChange,
    handleOptionChange,
    addOption,
    removeOption,
    removeQuestion,
}) => {
    return (
        <div key={index} className="border border-gray-300 p-2 rounded-lg my-4">
            <p>Pertanyaan {index + 1}</p>

            <InputField
                type="text"
                id={`question_text_${index}`}
                name="question_text"
                value={question.question_text}
                onChange={(e) =>
                    handleQuestionChange(index, "question_text", e.target.value)
                }
                error={errors[`questions.${index}.question_text`]}
                placeholder="Masukkan Pertanyaan"
            />

            <SelectField
                id={`input_type_${index}`}
                name="input_type"
                value={question.input_type}
                onChange={(option) =>
                    handleQuestionChange(index, "input_type", option.value)
                }
                options={inputTypeOptions}
                error={errors[`questions.${index}.input_type`]}
                placeholder="Pilih Tipe Input Jawaban..."
            />

            {["select", "radio"].includes(question.input_type) && (
                <div className="mb-4">
                    <label className="block font-medium text-sm text-gray-700 mb-2">
                        Opsi Pilihan
                    </label>

                    {question.options?.map((option, oindex) => (
                        <div
                            key={oindex}
                            className="flex items-center gap-2 mb-2"
                        >
                            <input
                                type="text"
                                value={option}
                                onChange={(e) =>
                                    handleOptionChange(
                                        index,
                                        oindex,
                                        e.target.value
                                    )
                                }
                                className="border p-2 rounded w-full"
                                placeholder={`Opsi ${oindex + 1}`}
                            />
                            <button
                                type="button"
                                onClick={() => removeOption(index, oindex)}
                                className="text-red-500 text-sm"
                            >
                                Hapus
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className="w-full flex items-center">
                {["select", "radio"].includes(question.input_type) && (
                    <button
                        type="button"
                        onClick={() => addOption(index)}
                        className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
                    >
                        Tambah Opsi
                    </button>
                )}
                <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                    className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer ml-auto"
                >
                    Hapus Pertanyaan
                </button>
            </div>
        </div>
    );
};

export default QuestionFormField;
