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

const Ormawa = ({ ormawas, auth }) => {
    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        handleChange,
        handleFileChange,
        handleSubmit,
        handleEdit,
        handleDelete,
    } = useCrud({
        nama: "",
        deskripsi: "",
        logo: "",
        est: "",
        visi: "",
        misi: "",
    });

    const [open, setOpen] = useState(false);
    const [viewData, setViewData] = useState(null);

    const handleView = (ormawa) => {
        setViewData(ormawa);
    };
    const handleCloseView = () => {
        setViewData(null);
    };

    return (
        <div className="mt-6">
            {/* Header Collapsible */}
            <div
                className="flex items-center justify-between shadow-lg border border-gray-100 rounded-xl px-6 py-3 cursor-pointer select-none"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className="text-xl font-bold">Ormawa</span>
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
                                !auth.permissions.includes("add ormawa")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={!auth.permissions.includes("add ormawa")}
                        >
                            Tambah Ormawa
                        </button>
                    </div>
                    <div className="relative overflow-x-auto sm:rounded-lg">
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th className="px-6 py-3">
                                        Nama Organisasi
                                    </th>
                                    <th className="px-6 py-3">
                                        Deskripsi Organisasi
                                    </th>
                                    <th className="px-6 py-3">
                                        Didirikan Pada
                                    </th>
                                    <th className="px-6 py-3">Logo</th>
                                    <th className="px-6 py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ormawas &&
                                ormawas.data &&
                                ormawas.data.length > 0 ? (
                                    ormawas.data.map((ormawa) => (
                                        <tr
                                            key={ormawa.id}
                                            className="bg-white text-center border-b border-gray-100"
                                        >
                                            <td className="px-6 py-4">
                                                {ormawa.nama}
                                            </td>
                                            <td className="px-6 py-4 truncate max-w-xs">
                                                {ormawa.deskripsi}
                                            </td>
                                            <td className="px-6 py-4">
                                                {ormawa.est}
                                            </td>
                                            <td className="px-6 py-4">
                                                {ormawa.logo && (
                                                    <a
                                                        target="_blank"
                                                        href={
                                                            ormawa.logo.startsWith(
                                                                "https://"
                                                            )
                                                                ? ormawa.logo
                                                                : `/storage/${ormawa.logo}`
                                                        }
                                                    >
                                                        <img
                                                            src={
                                                                ormawa.logo.startsWith(
                                                                    "https://"
                                                                )
                                                                    ? ormawa.logo
                                                                    : `/storage/${ormawa.logo}`
                                                            }
                                                            alt={ormawa.nama}
                                                            className="w-10 h-10 object-cover rounded-full mx-auto"
                                                        />
                                                    </a>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 flex justify-center space-x-3">
                                                <button
                                                    className="text-green-600 hover:underline cursor-pointer"
                                                    onClick={() =>
                                                        handleView(ormawa)
                                                    }
                                                >
                                                    <Eye />
                                                </button>
                                                <button
                                                    className={`text-blue-600 hover:underline cursor-pointer ${
                                                        !auth.permissions.includes(
                                                            "edit ormawa"
                                                        )
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }`}
                                                    onClick={() =>
                                                        handleEdit(ormawa)
                                                    }
                                                    disabled={
                                                        !auth.permissions.includes(
                                                            "edit ormawa"
                                                        )
                                                    }
                                                >
                                                    <Edit2Icon />
                                                </button>
                                                <button
                                                    className={`text-red-600 hover:underline cursor-pointer ${
                                                        !auth.permissions.includes(
                                                            "delete ormawa"
                                                        )
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }`}
                                                    onClick={() =>
                                                        handleDelete(
                                                            ormawa.id,
                                                            "/admin/ormawa/"
                                                        )
                                                    }
                                                    disabled={
                                                        !auth.permissions.includes(
                                                            "delete ormawa"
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
                                            Tidak ada data ormawa ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {/* Pagination */}
                        <div className="flex items-center justify-between p-4">
                            <TableDataCount data={ormawas} />
                            <Pagination data={ormawas} />
                        </div>
                    </div>
                    {/* Modal Tambah/Edit Ormawa */}
                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) => handleSubmit(e, "/admin/ormawa/")}
                        title={isEditMode ? "Edit Ormawa" : "Tambah Ormawa"}
                        isModalOpen={isModalOpen}
                        setIsModalOpen={setIsModalOpen}
                        disabled={isProcessing}
                    >
                        <InputField
                            type="text"
                            id="nama"
                            value={formData.nama}
                            onChange={handleChange}
                            error={errors.nama}
                            placeholder="Masukkan Nama Ormawa"
                        />
                        <textarea
                            id="deskripsi"
                            value={formData.deskripsi}
                            onChange={handleChange}
                            error={errors.deskripsi}
                            placeholder="Masukkan deskripsi ormawa"
                            rows={3}
                            className={`bg-white border ${
                                errors.deskripsi
                                    ? "border-red-500"
                                    : "border-gray-300"
                            } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none 
                            mb-4`}
                        />
                        <InputField
                            type="text"
                            id="est"
                            value={formData.est}
                            onChange={handleChange}
                            error={errors.est}
                            placeholder="Tahun Berdiri (EST)"
                        />

                        <textarea
                            id="visi"
                            value={formData.visi}
                            onChange={handleChange}
                            error={errors.visi}
                            placeholder="Masukkan visi, satu baris satu visi"
                            rows={3}
                            className={`bg-white border ${
                                errors.visi
                                    ? "border-red-500"
                                    : "border-gray-300"
                            } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none 
                            mb-4`}
                        />
                        <textarea
                            id="misi"
                            value={formData.misi}
                            onChange={handleChange}
                            error={errors.misi}
                            placeholder="Masukkan misi"
                            rows={3}
                            className={`bg-white border ${
                                errors.misi
                                    ? "border-red-500"
                                    : "border-gray-300"
                            } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none 
                            mb-4`}
                        />
                        <div>
                            <div className="flex items-center justify-center w-full">
                                <label
                                    htmlFor="logo"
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
                                        typeof formData.logo === "string" ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <p className="mb-2 text-sm text-gray-600">
                                                    logo saat ini
                                                </p>
                                                <img
                                                    src={`${window.location.origin}/storage/${formData.logo}`}
                                                    alt="Logo"
                                                    className="w-12 h-12 object-cover object-center rounded-md mx-auto"
                                                />
                                            </div>
                                        ) : (
                                            formData.logo && (
                                                <p className="text-sm text-green-600">
                                                    {formData.logo.name} ✅
                                                </p>
                                            )
                                        )}
                                    </div>
                                    <input
                                        id="logo"
                                        name="logo"
                                        type="file"
                                        className="hidden"
                                        onChange={(e) =>
                                            handleFileChange(e, "logo")
                                        }
                                    />
                                </label>
                            </div>

                            {errors.logo && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.logo}
                                </p>
                            )}
                        </div>
                    </FormModal>
                    {/* Modal View Ormawa */}
                    <Modal
                        isModalOpen={!!viewData}
                        onClose={handleCloseView}
                        title="Detail Ormawa"
                        modalStyle="max-w-3xl"
                    >
                        {viewData && (
                            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                                {/* Logo & Identitas */}
                                <div className="flex flex-col items-center md:w-1/3 w-full">
                                    {viewData.logo && (
                                        <img
                                            src={
                                                viewData.logo.startsWith(
                                                    "https://"
                                                )
                                                    ? viewData.logo
                                                    : `/storage/${viewData.logo}`
                                            }
                                            alt={viewData.nama}
                                            className="w-32 h-32 object-cover rounded-full shadow mb-4 border-4 border-primary"
                                        />
                                    )}
                                    <h3 className="text-2xl font-bold text-center mb-1 text-primary">
                                        {viewData.nama}
                                    </h3>
                                    <div className="text-primary text-base font-semibold mb-2">
                                        EST. {viewData.est}
                                    </div>
                                </div>
                                {/* Detail Info */}
                                <div className="flex-1 w-full space-y-4">
                                    <div className="bg-gray-50 rounded-lg p-4 shadow">
                                        <div className="font-semibold text-primary mb-1">
                                            Deskripsi Organisasi
                                        </div>
                                        <div className="text-gray-700 whitespace-pre-line text-sm">
                                            {viewData.deskripsi}
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-4 shadow">
                                        <div className="font-semibold text-primary mb-1">
                                            Visi
                                        </div>
                                        {viewData.visi &&
                                        viewData.visi.split(/\r?\n/).length >
                                            1 ? (
                                            <ul className="list-disc list-inside text-gray-700 text-sm">
                                                {viewData.visi
                                                    .split(/\r?\n/)
                                                    .map(
                                                        (v, i) =>
                                                            v && (
                                                                <li key={i}>
                                                                    {v}
                                                                </li>
                                                            )
                                                    )}
                                            </ul>
                                        ) : (
                                            <div className="text-gray-700 text-sm">
                                                {viewData.visi}
                                            </div>
                                        )}
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-4 shadow">
                                        <div className="font-semibold text-primary mb-1">
                                            Misi
                                        </div>
                                        {viewData.misi &&
                                        viewData.misi.split(/\r?\n/).length >
                                            1 ? (
                                            <ul className="list-decimal list-inside text-gray-700 text-sm">
                                                {viewData.misi
                                                    .split(/\r?\n/)
                                                    .map(
                                                        (m, i) =>
                                                            m && (
                                                                <li key={i}>
                                                                    {m}
                                                                </li>
                                                            )
                                                    )}
                                            </ul>
                                        ) : (
                                            <div className="text-gray-700 text-sm">
                                                {viewData.misi}
                                            </div>
                                        )}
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

export default Ormawa;
