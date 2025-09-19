import { Head, router } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Toast } from "../../utils/toast";
import SelectField from "../../Components/Elements/SelectField";
import InputField from "../../Components/Elements/InputField";

const TracerForm = ({ packages, roles }) => {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [errors, setErrors] = useState({});

    const filterPackagesByRole = (roles) => {
        const filtered = packages.filter((pkg) => {
            // Kalau respondent_type string tunggal
            return roles.includes(pkg.respondent_type);
        });
        return filtered;
    };

    useEffect(() => {
        const filtered = filterPackagesByRole(roles);
        setQuestions(
            filtered.flatMap((pkg) => pkg.questions ?? []) // gabungin semua pertanyaan dari tiap package
        );
    }, [packages, roles]);

    const handleChange = (id, value) => {
        setAnswers((prev) => ({
            ...prev,
            [id]: value,
        }));
        setErrors((prev) => ({
            ...prev,
            [id]: "",
        }));
    };

    const validateForm = () => {
        let valid = true;
        let newErrors = {};

        questions.forEach((q) => {
            if (!answers[q.id] || answers[q.id].trim?.() === "") {
                valid = false;
                newErrors[q.id] = "Field ini wajib diisi.";
            }
        });

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            Toast.fire({
                icon: "error",
                title: "Mohon isi semua pertanyaan.",
            });
            return;
        }

        // Format data jawaban sesuai kebutuhan DB
        const formattedAnswers = questions.map((q) => ({
            question_id: q.id,
            package_id: q.package_id, // Asumsinya setiap pertanyaan punya package_id
            answer: answers[q.id] || "", // amanin fallback
        }));

        router.post(
            "/tracerstudy/form/submit",
            { answers: formattedAnswers },
            {
                onSuccess: () => {
                    Toast.fire({
                        icon: "success",
                        title: "Data berhasil submit!",
                    });
                    setAnswers({});
                    setErrors({});
                    router.visit("tracerstudy");
                },
                onError: (errors) => {
                    Toast.fire({
                        icon: "error",
                        title: "Data gagal disubmit!",
                    });
                    console.error(errors);
                },
            }
        );
    };

    return (
        <>
            <Head title="Formulir Tracer Studi" />
            <div className="mx-auto max-w-container px-4 py-8 md:py-12">
                <div className="bg-gray-100 max-w-[800px] mx-auto p-6 rounded-lg shadow-md">
                    <h1 className="text-center text-3xl font-semibold mb-8">
                        Formulir Tracer Study{" "}
                        {roles.includes("alumni") ? "Alumni" : "Perusahaan"}
                    </h1>

                    {questions.length === 0 ? (
                        <p className="text-center text-gray-500">
                            Tidak ada pertanyaan untuk peran kamu.
                        </p>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 max-w-[720px] mx-auto"
                        >
                            {questions.map((q, index) => (
                                <div key={q.id}>
                                    <label className="block font-medium mb-2">
                                        {index + 1}. {q.question_text}
                                    </label>

                                    {q.input_type === "text" && (
                                        <InputField
                                            type="text"
                                            value={answers[q.id] || ""}
                                            onChange={(e) =>
                                                handleChange(
                                                    q.id,
                                                    e.target.value
                                                )
                                            }
                                        />
                                    )}

                                    {q.input_type === "textarea" && (
                                        <textarea
                                            className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none"
                                            value={answers[q.id] || ""}
                                            onChange={(e) =>
                                                handleChange(
                                                    q.id,
                                                    e.target.value
                                                )
                                            }
                                        />
                                    )}

                                    {q.input_type === "number" && (
                                        <InputField
                                            type="number"
                                            value={answers[q.id] || ""}
                                            onChange={(e) =>
                                                handleChange(
                                                    q.id,
                                                    e.target.value
                                                )
                                            }
                                        />
                                    )}

                                    {q.input_type === "radio" &&
                                        q.options?.map((opt, idx) => (
                                            <label
                                                key={idx}
                                                className="flex items-center gap-2 cursor-pointer"
                                            >
                                                <input
                                                    type="radio"
                                                    className="radio radio-primary mb-2"
                                                    name={`question-${q.id}`}
                                                    value={opt.option_text}
                                                    checked={
                                                        answers[q.id] ===
                                                        opt.option_text
                                                    }
                                                    onChange={(e) =>
                                                        handleChange(
                                                            q.id,
                                                            e.target.value
                                                        )
                                                    }
                                                />{" "}
                                                {opt.option_text}
                                            </label>
                                        ))}

                                    {q.input_type === "select" && (
                                        <SelectField
                                            id={`question-${q.id}`}
                                            name={`question-${q.id}`}
                                            value={answers[q.id]}
                                            onChange={(option) =>
                                                handleChange(q.id, option.value)
                                            }
                                            options={q.options?.map((opt) => ({
                                                label: opt.option_text,
                                                value: opt.option_text,
                                            }))}
                                            error={errors?.[q.id]}
                                            placeholder="-- Pilih --"
                                        />
                                    )}

                                    {errors[q.id] && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors[q.id]}
                                        </p>
                                    )}
                                </div>
                            ))}

                            <button
                                type="submit"
                                className="bg-primary text-white px-4 py-2 rounded cursor-pointer"
                            >
                                Kirim
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </>
    );
};

export default TracerForm;
