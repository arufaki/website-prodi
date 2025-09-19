import { Head } from "@inertiajs/react";
import { Eye, Upload } from "react-feather";
import { useState } from "react";
import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import useCrud from "../../hooks/useCrud";
import Modal from "../../Components/Elements/Modal";
import dayjs from "dayjs";
import "dayjs/locale/id";

dayjs.locale("id");

const UserRepositoryPractice = ({ repositoryPractices, flash }) => {
    const [showDetail, setShowDetail] = useState(false);
    const [selectedPractice, setSelectedPractice] = useState(null);
    const [viewData, setViewData] = useState(null);

    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        setErrors,
        setFormData,
        handleChange,
        handleSubmit,
        handleEdit,
        handleDelete,
    } = useCrud({
        name: "",
        type: "",
        file: null,
    });

    const handleFileChange = (e, fieldName) => {
        const file = e.target.files[0];
        if (!file) {
            setErrors({ ...errors, [fieldName]: "Harus upload file!" });
            return;
        }

        // Validasi tipe file (PDF saja)
        const allowedTypes = ["application/pdf"];

        if (!allowedTypes.includes(file.type)) {
            setErrors({
                ...errors,
                [fieldName]: "Format file harus PDF!",
            });
            return;
        }

        // Validasi ukuran file (5MB)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            setErrors({
                ...errors,
                [fieldName]: "Ukuran file maksimal 5MB!",
            });
            return;
        }

        setFormData({
            ...formData,
            [fieldName]: file,
            name: file.name,
            type: "PDF",
        });
        setErrors({ ...errors, [fieldName]: "" });
    };

    const handleView = (practice) => {
        setViewData(practice);
    };

    const handleCloseView = () => {
        setViewData(null);
    };

    const formatDateTime = (date) => {
        return dayjs(date).format("DD MMMM YYYY - HH:mm") + " WIB";
    };

    return (
        <>
            <Head title="Repository Kerja Praktek" />

            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">
                        Repository Kerja Praktek
                    </h1>
                    <div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="text-white font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer bg-blue-700 hover:bg-blue-800 focus:ring-blue-300 flex items-center gap-2"
                        >
                            <Upload size={16} />
                            Upload File
                        </button>
                    </div>
                </div>

                <table className="w-full text-sm text-left text-gray-700 border border-gray-100 mt-6">
                    <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                        <tr>
                            <th className="px-6 py-3">Nama File</th>
                            <th className="px-6 py-3">Tipe</th>
                            <th className="px-6 py-3">Waktu Upload</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {repositoryPractices?.length > 0 ? (
                            repositoryPractices.map((practice, index) => (
                                <tr
                                    key={index}
                                    className="bg-white border-b border-gray-100 text-center"
                                >
                                    <td className="px-6 py-4">
                                        {practice.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        {practice.type}
                                    </td>
                                    <td className="px-6 py-4">
                                        {formatDateTime(practice.created_at)}
                                    </td>
                                    <td className="px-6 py-4">
                                        {practice.status === "accepted" ? (
                                            <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
                                                Disetujui
                                            </span>
                                        ) : practice.status === "rejected" ? (
                                            <span className="inline-block bg-red-100 text-red-700 text-sm font-medium px-3 py-1 rounded-full">
                                                Ditolak
                                            </span>
                                        ) : (
                                            <span className="inline-block bg-yellow-100 text-yellow-700 text-sm font-medium px-3 py-1 rounded-full">
                                                Menunggu
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 flex justify-center space-x-3">
                                        <button
                                            className="text-green-600 hover:underline cursor-pointer"
                                            onClick={() => handleView(practice)}
                                        >
                                            <Eye />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="text-center p-4">
                                    Belum ada file yang diupload.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Modal Upload File */}
                <FormModal
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    title="Upload File Repository"
                    onSubmit={(e) =>
                        handleSubmit(e, "/user/repository-practice/")
                    }
                    disabled={isProcessing}
                >
                    <div className="space-y-4">
                        <div>
                            <div className="flex items-center justify-center w-full">
                                <label
                                    htmlFor="file"
                                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-white hover:bg-gray-100"
                                >
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <svg
                                            className="w-8 h-8 mb-4 text-gray-400"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 20 16"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                                            />
                                        </svg>
                                        <p className="mb-2 text-sm text-gray-600">
                                            <span className="font-semibold">
                                                Click to upload
                                            </span>{" "}
                                            atau drag and drop file PDF
                                        </p>
                                        {formData.file && (
                                            <p className="text-sm text-green-600">
                                                {formData.file.name} ✅
                                            </p>
                                        )}
                                    </div>
                                    <input
                                        id="file"
                                        name="file"
                                        type="file"
                                        className="hidden"
                                        onChange={(e) =>
                                            handleFileChange(e, "file")
                                        }
                                        accept=".pdf"
                                    />
                                </label>
                            </div>
                            {errors.file && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.file}
                                </p>
                            )}
                        </div>

                        <InputField
                            label="Nama File"
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            error={errors.name}
                            disabled={true}
                        />

                        <InputField
                            label="Tipe File"
                            type="text"
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            error={errors.type}
                            disabled={true}
                        />
                    </div>
                </FormModal>

                {/* Modal View File */}
                <Modal
                    isModalOpen={!!viewData}
                    onClose={handleCloseView}
                    title={
                        <div className="flex items-center gap-3">
                            <span className="text-xl font-bold">
                                Detail Repository
                            </span>
                            <span
                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    viewData?.status === "accepted"
                                        ? "bg-green-100 text-green-700"
                                        : viewData?.status === "rejected"
                                        ? "bg-red-100 text-red-700"
                                        : "bg-yellow-100 text-yellow-700"
                                }`}
                            >
                                {viewData?.status === "accepted"
                                    ? "Disetujui"
                                    : viewData?.status === "rejected"
                                    ? "Ditolak"
                                    : "Menunggu"}
                            </span>
                        </div>
                    }
                    modalStyle="max-w-4xl w-[95%] md:w-[90%] lg:w-[85%] h-fit"
                >
                    {viewData && (
                        <div className="space-y-6">
                            {/* Info Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                                {/* Kolom Kiri - Info File */}
                                <div className="space-y-4">
                                    <div className="bg-white rounded-xl p-3 md:p-4 shadow-sm border border-gray-100">
                                        <h3 className="font-semibold text-gray-800 mb-2 md:mb-3 text-base md:text-lg">
                                            Informasi File
                                        </h3>
                                        <div className="space-y-2 md:space-y-3">
                                            <div>
                                                <label className="text-xs md:text-sm text-gray-500">
                                                    Nama File
                                                </label>
                                                <p className="font-medium text-gray-800 text-sm md:text-base break-words">
                                                    {viewData.name}
                                                </p>
                                            </div>
                                            <div>
                                                <label className="text-xs md:text-sm text-gray-500">
                                                    Tipe File
                                                </label>
                                                <p className="font-medium text-gray-800 text-sm md:text-base">
                                                    {viewData.type}
                                                </p>
                                            </div>
                                            <div>
                                                <label className="text-xs md:text-sm text-gray-500">
                                                    Waktu Upload
                                                </label>
                                                <p className="font-medium text-gray-800 text-sm md:text-base">
                                                    {formatDateTime(
                                                        viewData.created_at
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Status Info */}
                                    <div className="bg-white rounded-xl p-3 md:p-4 shadow-sm border border-gray-100">
                                        <h3 className="font-semibold text-gray-800 mb-2 md:mb-3 text-base md:text-lg">
                                            Status Repository
                                        </h3>
                                        {viewData.approved_at && (
                                            <div className="mb-2 md:mb-3">
                                                <label className="text-xs md:text-sm text-gray-500">
                                                    Waktu Persetujuan
                                                </label>
                                                <p className="font-medium text-gray-800 text-sm md:text-base">
                                                    {formatDateTime(
                                                        viewData.approved_at
                                                    )}
                                                </p>
                                            </div>
                                        )}
                                        {viewData.admin_notes && (
                                            <div>
                                                <label className="text-xs md:text-sm text-gray-500">
                                                    Catatan Admin
                                                </label>
                                                <div className="mt-1 p-2 md:p-3 bg-gray-50 rounded-lg text-gray-700 text-sm md:text-base">
                                                    {viewData.admin_notes}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Kolom Kanan - Preview File */}
                                <div className="bg-white rounded-xl p-3 md:p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center justify-between mb-2 md:mb-3">
                                        <h3 className="font-semibold text-gray-800 text-base md:text-lg">
                                            Preview File
                                        </h3>
                                        <a
                                            href={`/storage/${viewData.file_path}`}
                                            target="_blank"
                                            className="inline-flex items-center gap-1.5 text-xs md:text-sm text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-3.5 w-3.5 md:h-4 md:w-4"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            Download
                                        </a>
                                    </div>
                                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-gray-200">
                                        <iframe
                                            src={`/storage/${viewData.file_path}`}
                                            className="w-full h-full"
                                            title="File Preview"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </>
    );
};

export default UserRepositoryPractice;
