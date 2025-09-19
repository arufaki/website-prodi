import { useState } from "react";
import useCrud from "./useCrud";

const defaultQuestion = {
    question_text: "",
    input_type: "",
    is_required: 0,
    options: [],
};

const useTracerStudyForm = () => {
    const [modalView, setModalView] = useState(false);
    const [selectedQuestions, setSelectedQuestions] = useState(null);
    const [showAnswers, setShowAnswers] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState(null);

    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        handleChange,
        handleSelect,
        handleSubmit,
        setIsEditMode,
        handleDelete,
        setFormData,
    } = useCrud({
        package_name: "",
        package_year: "",
        is_active: false,
        respondent_type: "",
        questions: [defaultQuestion],
    });

    const handleEdit = (data) => {
        setIsEditMode(true);
        setIsModalOpen(true);

        setFormData({
            id: data.id,
            package_name: data.name,
            package_year: data.year,
            is_active: data.is_active,
            respondent_type: data.respondent_type,
            questions: data.questions?.map((q) => ({
                question_text: q.question_text,
                input_type: q.input_type,
                is_required: q.is_required,
                options: q.options?.map((opt) => opt.option_text) || [],
            })) || [defaultQuestion],
        });
    };

    const handleQuestionChange = (qIndex, key, value) => {
        const updatedQuestions = [...formData.questions];
        updatedQuestions[qIndex] = {
            ...updatedQuestions[qIndex],
            [key]: value,
        };
        setFormData({
            ...formData,
            questions: updatedQuestions,
        });
    };

    const addQuestion = () => {
        setFormData({
            ...formData,
            questions: [
                ...formData.questions,
                {
                    ...defaultQuestion,
                    options: [], // Pastikan ini array baru
                },
            ],
        });
    };

    const removeQuestion = (qIndex) => {
        const updatedQuestions = formData.questions.filter(
            (_, i) => i !== qIndex
        );
        setFormData({ ...formData, questions: updatedQuestions });
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const updatedQuestions = [...formData.questions];
        updatedQuestions[qIndex].options[oIndex] = value; // Memperbarui hanya opsi yang sesuai
        setFormData({ ...formData, questions: updatedQuestions });
    };

    const addOption = (qIndex) => {
        const updatedQuestions = [...formData.questions];
        updatedQuestions[qIndex].options.push(""); // Menambahkan opsi kosong pada pertanyaan yang sesuai
        setFormData({ ...formData, questions: updatedQuestions });
    };

    const removeOption = (qIndex, oIndex) => {
        const updatedQuestions = [...formData.questions];
        updatedQuestions[qIndex].options = updatedQuestions[
            qIndex
        ].options.filter((_, i) => i !== oIndex);
        setFormData({ ...formData, questions: [...updatedQuestions] });
    };

    const resetFormData = () => {
        setFormData({
            package_name: "",
            package_year: "",
            is_active: false,
            questions: [{ ...defaultQuestion }],
        });
    };

    const handleView = (question) => {
        setSelectedQuestions(question);
        setModalView(true);
    };

    return {
        modalView,
        setModalView,
        selectedQuestions,
        setSelectedQuestions,
        showAnswers,
        setShowAnswers,
        selectedQuestion,
        setSelectedQuestion,
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        handleChange,
        handleSelect,
        handleSubmit,
        setIsEditMode,
        handleDelete,
        setFormData,
        handleEdit,
        handleView,
        handleQuestionChange,
        addQuestion,
        removeQuestion,
        handleOptionChange,
        addOption,
        removeOption,
        resetFormData,
    };
};

export default useTracerStudyForm;
