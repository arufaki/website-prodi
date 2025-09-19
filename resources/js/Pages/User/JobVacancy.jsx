import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import useCrud from "../../hooks/useCrud";
import LokerTable from "../../Components/User/LokerSI/LokerTable";
import LokerForm from "../../Components/User/LokerSI/LokerForm";
import LokerDetail from "../../Components/User/LokerSI/LokerDetail";

const initialForm = {
    category: "",
    title: "",
    description: "",
    location: "",
    work_location: "",
    employment_type: "",
    company: "",
    link: "",
};

const JobVacancy = ({ jobVacancies, auth }) => {
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);

    // Cek apakah user adalah alumni
    const isAlumni = auth?.roles?.includes("alumni");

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
        handleEdit,
        handleDelete,
        handleEditorChange,
    } = useCrud(initialForm);

    const handleShowDetail = (job) => {
        setSelectedJob(job);
        setIsDetailModalOpen(true);
    };

    // Jika bukan alumni, tampilkan halaman akses ditolak
    if (!isAlumni) {
        return (
            <>
                <Head title="Loker SI" />
                <div className="h-[calc(100vh-200px)] flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-semibold text-gray-700 mb-4">
                            Anda belum memiliki akses ke Lowongan Kerja
                        </h1>
                        <p className="text-gray-600 mb-4">
                            Verifikasi NIM Anda untuk mendapatkan role alumni
                            secara otomatis.
                        </p>
                        <Link
                            href="/user/tracerstudy"
                            className="text-white font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer bg-blue-700 hover:bg-blue-800 focus:ring-blue-300"
                        >
                            Verifikasi NIM Alumni
                        </Link>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Loker SI" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Loker SI</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer"
                    >
                        Tambah Loker
                    </button>
                </div>

                <LokerTable
                    jobVacancies={jobVacancies}
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                    handleShowDetail={handleShowDetail}
                />
            </div>

            <LokerForm
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                isEditMode={isEditMode}
                isProcessing={isProcessing}
                formData={formData}
                errors={errors}
                handleChange={handleChange}
                handleSelect={handleSelect}
                handleSubmit={handleSubmit}
                handleEditorChange={handleEditorChange}
            />

            <LokerDetail
                isModalOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                selectedJob={selectedJob}
            />
        </>
    );
};

export default JobVacancy;
