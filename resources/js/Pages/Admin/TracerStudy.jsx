import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import { Head } from "@inertiajs/react";
import QuestionFormField from "../../Components/Admin/TracerStudy/QuestionFormField";
import QuestionTable from "../../Components/Admin/TracerStudy/QuestionTable";
import QuestionModal from "../../Components/Admin/TracerStudy/QuestionModal";
import useTracerStudyForm from "../../hooks/useTracerStudyForm";
import SelectField from "../../Components/Elements/SelectField";
import { useState } from "react";
import ApprovalModal from "../../Components/Admin/TracerStudy/ApprovalModal";
import RequestRoleModal from "../../Components/Admin/TracerStudy/RequestRoleModal";

const TracerStudy = ({
    packages,
    formattedSubmissions,
    auth,
    alumniRequestRole,
}) => {
    const {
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
        handleSubmit,
        handleEdit,
        handleDelete,
        handleQuestionChange,
        addQuestion,
        removeQuestion,
        handleOptionChange,
        addOption,
        removeOption,
        resetFormData,
        handleView,
        handleSelect,
    } = useTracerStudyForm();

    const [modalApproval, setModalApproval] = useState(false);
    const [showApprovalAnswer, setShowApprovalAnswer] = useState(false);
    const [selectUserAnswer, setSelectUserAnswer] = useState(null);
    const [modalRequestRole, setModalRequestRole] = useState(false);

    return (
        <>
            <Head title="Tracer Study" />

            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Tracer Study</h1>
                    <div>
                        <div className="relative inline-block">
                            <button
                                onClick={() => setModalRequestRole(true)}
                                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-none font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none mt-3 cursor-pointer relative"
                            >
                                Request Role Alumni
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {alumniRequestRole?.length ?? 0}
                                </span>
                            </button>
                        </div>

                        <div className="relative inline-block">
                            <button
                                onClick={() => setModalApproval(true)}
                                className="text-white bg-green-700 hover:bg-green-800 focus:ring-none font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 focus:outline-none mt-3 cursor-pointer relative"
                            >
                                Request Approval
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {formattedSubmissions?.length ?? 0}
                                </span>
                            </button>
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 mt-3 cursor-pointer ${
                                !auth.permissions.includes(
                                    "add paket pertanyaan"
                                )
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={
                                !auth.permissions.includes(
                                    "add paket pertanyaan"
                                )
                            }
                        >
                            Tambah Paket Pertanyaan
                        </button>
                    </div>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg">
                    <QuestionTable
                        data={packages}
                        onView={handleView}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        auth={auth}
                    />

                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) => handleSubmit(e, "/admin/tracerstudy/")}
                        title={
                            isEditMode
                                ? "Edit Paket Pertanyaan Tracer Study"
                                : "Tambah Paket Pertanyaan Tracer Study"
                        }
                        isModalOpen={isModalOpen}
                        setIsModalOpen={setIsModalOpen}
                        disabled={isProcessing}
                    >
                        {/* input package */}
                        <p>Detail Paket Pertanyaan</p>
                        <InputField
                            type="text"
                            id="package_name"
                            name="package_name"
                            value={formData.package_name}
                            onChange={handleChange}
                            error={errors.package_name}
                            placeholder="Masukkan Judul Paket Pertanyaan..."
                        />

                        <InputField
                            type="number"
                            id="package_year"
                            name="package_year"
                            value={formData.package_year}
                            onChange={handleChange}
                            error={errors.package_year}
                            placeholder="Masukkan Tahun Paket Pertanyaan..."
                        />

                        <SelectField
                            id="respondent_type"
                            name="respondent_type"
                            placeholder="Pilih Tipe Responden..."
                            value={
                                formData.respondent_type !== undefined
                                    ? formData.respondent_type
                                    : "alumni"
                            } // Default aktif saat tambah
                            onChange={(option) =>
                                handleSelect(option, "respondent_type")
                            }
                            options={[
                                { label: "Alumni", value: "alumni" },
                                { label: "Perusahaan", value: "employer" },
                            ]}
                            error={errors.respondent_type}
                        />

                        {isEditMode ? (
                            <SelectField
                                id="is_active"
                                name="is_active"
                                value={
                                    formData.is_active !== undefined
                                        ? formData.is_active
                                        : 1
                                }
                                onChange={(option) =>
                                    handleSelect(option, "is_active")
                                }
                                options={[
                                    { label: "Aktif", value: 1 },
                                    { label: "Tidak Aktif", value: 0 },
                                ]}
                                error={errors.is_active}
                            />
                        ) : null}

                        <div className="my-7">
                            {/* Input pertanmyuaannya */}
                            {formData.questions.map((question, index) => (
                                <QuestionFormField
                                    key={index}
                                    question={question}
                                    index={index}
                                    errors={errors}
                                    handleQuestionChange={handleQuestionChange}
                                    handleOptionChange={handleOptionChange}
                                    addOption={addOption}
                                    removeOption={removeOption}
                                    removeQuestion={removeQuestion}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={addQuestion}
                            className="bg-green-600 text-white px-4 py-2 rounded mt-2 cursor-pointer"
                        >
                            Tambah Pertanyaan
                        </button>
                    </FormModal>

                    <QuestionModal
                        isOpen={modalView}
                        onClose={() => {
                            setModalView(false);
                            setShowAnswers(false);
                            setSelectedQuestions(null);
                            resetFormData();
                        }}
                        selectedQuestions={selectedQuestions}
                        selectedQuestion={selectedQuestion}
                        setSelectedQuestion={setSelectedQuestion}
                        showAnswers={showAnswers}
                        setShowAnswers={setShowAnswers}
                    />
                    <ApprovalModal
                        isOpen={modalApproval}
                        onClose={() => {
                            setModalApproval(false);
                            setSelectedQuestions(null);
                            resetFormData();
                        }}
                        data={formattedSubmissions}
                        showApprovalAnswer={showApprovalAnswer}
                        setShowApprovalAnswer={setShowApprovalAnswer}
                        setSelectUserAnswer={setSelectUserAnswer}
                        selectUserAnswer={selectUserAnswer}
                        auth={auth}
                    />
                    {/* modal request role */}
                    <RequestRoleModal
                        isOpen={modalRequestRole}
                        onClose={() => setModalRequestRole(false)}
                        requestRoles={alumniRequestRole}
                    />
                </div>
            </div>
        </>
    );
};

export default TracerStudy;
