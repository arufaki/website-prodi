import { useState } from "react";
import Pagination from "../../Elements/Pagination";
import TableDataCount from "../../Elements/TableDataCount";
import useCrud from "../../../hooks/useCrud";
import FormModal from "../../Elements/FormModal";
import InputField from "../../Elements/InputField";
import {
    ChevronDownIcon,
    ChevronUpIcon,
    Edit2Icon,
    Eye,
    Trash2Icon,
} from "lucide-react";
import Modal from "../../Elements/Modal";

const AcademicFile = ({ academicFiles, auth }) => {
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
        file_path: "",
    });

    const [open, setOpen] = useState(false);
    const [viewData, setViewData] = useState(null);

    const handleView = (file) => {
        setViewData(file);
    };
    const handleCloseView = () => {
        setViewData(null);
    };

    const handleFileChange = (e, fieldName) => {
        const file = e.target.files[0];

        if (!file) {
            setErrors({ ...errors, [fieldName]: "Harus upload gambar!" });
            return;
        }

        // Validasi tipe file
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/gif",
            "image/webp",
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "application/vnd.ms-excel",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ];
        if (!allowedTypes.includes(file.type)) {
            setErrors({
                ...errors,
                [fieldName]:
                    "Format file harus pdf, doc, docx, xls, xlsx, jpg, jpeg, png, gif, atau webp!",
            });
            return;
        }

        // Validasi ukuran file (2MB = 2 * 1024 * 1024 bytes)
        const maxSize = 2 * 1024 * 1024; // 2MB dalam bytes
        if (file.size > maxSize) {
            setErrors({
                ...errors,
                [fieldName]: "Ukuran file maksimal 2MB!",
            });
            return;
        }

        // Jika semua validasi berhasil
        setFormData({ ...formData, [fieldName]: file });
        setErrors({ ...errors, [fieldName]: "" });
    };

    return (
        <div className="mt-6">
            {/* Header Collapsible */}
            <div
                className="flex items-center justify-between shadow-lg border border-gray-100 rounded-xl px-6 py-3 cursor-pointer select-none"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className="text-xl font-bold">File Akademik</span>
                {open ? (
                    <ChevronUpIcon size={32} />
                ) : (
                    <ChevronDownIcon size={32} />
                )}
            </div>

            {/* Panel Content */}
            {open && (
                <div className="p-6 rounded-xl shadow-lg border border-gray-100 mt-2">
                    <div className="flex items-center justify-end">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className={`text-white bg-primary hover:bg-primary/90 focus:ring-4 focus:ring-primary/30 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer ${
                                !auth.permissions.includes("add file akademik")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={!auth.permissions.includes("add file akademik")}
                        >
                            Tambah File Akademik
                        </button>
                    </div>
                    <div className="relative overflow-x-auto sm:rounded-lg">
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th className="px-6 py-3">Nama File</th>
                                    <th className="px-6 py-3">File</th>
                                    <th className="px-6 py-3">Jenis File</th>
                                    <th className="px-6 py-3">
                                        Tanggal Upload
                                    </th>
                                    <th className="px-6 py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {academicFiles &&
                                academicFiles.data &&
                                academicFiles.data.length > 0 ? (
                                    academicFiles.data.map((file) => (
                                        <tr
                                            key={file.id}
                                            className="bg-white text-center border-b border-gray-100"
                                        >
                                            <td className="px-6 py-4">
                                                {file.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                <a
                                                    href={`/storage/${file.file_path}`}
                                                    target="_blank"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Lihat File
                                                </a>
                                            </td>
                                            <td className="px-6 py-4">
                                                {file.file_path
                                                    .split(".")
                                                    .pop()
                                                    .toUpperCase()}
                                            </td>
                                            <td className="px-6 py-4">
                                                {new Date(
                                                    file.created_at
                                                ).toLocaleDateString("id-ID")}
                                            </td>
                                            <td className="px-6 py-4 flex justify-center space-x-3">
                                                <button
                                                    className="text-green-600 hover:underline cursor-pointer"
                                                    onClick={() =>
                                                        handleView(file)
                                                    }
                                                >
                                                    <Eye />
                                                </button>
                                                <button
                                                    className={`text-blue-600 hover:underline cursor-pointer ${
                                                        !auth.permissions.includes(
                                                            "edit file akademik"
                                                        )
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }`}
                                                    onClick={() =>
                                                        handleEdit(file)
                                                    }
                                                    disabled={
                                                        !auth.permissions.includes(
                                                            "edit file akademik"
                                                        )
                                                    }
                                                >
                                                    <Edit2Icon />
                                                </button>
                                                <button
                                                    className={`text-red-600 hover:underline cursor-pointer ${
                                                        !auth.permissions.includes(
                                                            "delete file akademik"
                                                        )
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }`}
                                                    onClick={() =>
                                                        handleDelete(
                                                            file.id,
                                                            "/admin/academic-file/"
                                                        )
                                                    }
                                                    disabled={
                                                        !auth.permissions.includes(
                                                            "delete file akademik"
                                                        )
                                                    }
                                                >
                                                    <Trash2Icon />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="text-center p-4"
                                        >
                                            Tidak ada file akademik ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {/* Pagination */}
                        <div className="flex items-center justify-between p-4">
                            <TableDataCount data={academicFiles} />
                            <Pagination data={academicFiles} />
                        </div>
                    </div>

                    {/* Modal Tambah/Edit File Akademik */}
                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) =>
                            handleSubmit(e, "/admin/academic-file/")
                        }
                        title={
                            isEditMode
                                ? "Edit File Akademik"
                                : "Tambah File Akademik"
                        }
                        isModalOpen={isModalOpen}
                        setIsModalOpen={setIsModalOpen}
                        disabled={isProcessing}
                    >
                        <InputField
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            error={errors.name}
                            placeholder="Masukkan Nama File"
                        />
                        <div>
                            <div className="flex items-center justify-center w-full">
                                <label
                                    htmlFor="file_path"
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
                                            or drag and drop
                                        </p>
                                        {isEditMode &&
                                        typeof formData.file_path ===
                                            "string" ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <p className="mb-2 text-sm text-gray-600">
                                                    file saat ini
                                                </p>
                                                <a
                                                    href={`/storage/${formData.file_path}`}
                                                    target="_blank"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Lihat File
                                                </a>
                                            </div>
                                        ) : (
                                            formData.file_path && (
                                                <p className="text-sm text-green-600">
                                                    {formData.file_path.name} ✅
                                                </p>
                                            )
                                        )}
                                    </div>
                                    <input
                                        id="file_path"
                                        name="file_path"
                                        type="file"
                                        className="hidden"
                                        onChange={(e) =>
                                            handleFileChange(e, "file_path")
                                        }
                                    />
                                </label>
                            </div>

                            {errors.file_path && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.file_path}
                                </p>
                            )}
                        </div>
                    </FormModal>

                    {/* Modal View File Akademik */}
                    <Modal
                        isModalOpen={!!viewData}
                        onClose={handleCloseView}
                        title="Detail File Akademik"
                        modalStyle="max-w-2xl"
                    >
                        {viewData && (
                            <div className="flex flex-col gap-4">
                                <div className="bg-gray-50 rounded-lg p-4 shadow">
                                    <div className="font-semibold text-primary mb-1">
                                        Nama File
                                    </div>
                                    <div className="text-gray-700">
                                        {viewData.name}
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 shadow">
                                    <div className="font-semibold text-primary mb-1">
                                        File
                                    </div>
                                    <a
                                        href={`/storage/${viewData.file_path}`}
                                        target="_blank"
                                        className="text-blue-600 hover:underline"
                                    >
                                        Lihat File
                                    </a>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 shadow">
                                    <div className="font-semibold text-primary mb-1">
                                        Tanggal Upload
                                    </div>
                                    <div className="text-gray-700">
                                        {new Date(
                                            viewData.created_at
                                        ).toLocaleDateString("id-ID")}
                                    </div>
                                </div>
                            </div>
                        )}
                    </Modal>
                </div>
            )}
        </div>
    );
};

export default AcademicFile;
