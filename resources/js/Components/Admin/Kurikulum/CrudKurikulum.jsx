import InputField from "../../Elements/InputField";
import Modal from "../../Elements/Modal";
import useCrud from "../../../hooks/useCrud";
import PaginationFrontEnd from "../../Elements/PaginationFrontEnd";
import { PencilIcon, TrashIcon } from "lucide-react";
import { useState } from "react";
import SelectField from "../../Elements/SelectField";
import { router } from "@inertiajs/react";
import { Toast } from "../../../utils/toast";

const CrudKurikulum = ({ isModalOpen, setIsModalOpen, curriculums, auth }) => {
    const {
        formData,
        errors,
        handleChange,
        handleSubmit: originalHandleSubmit,
        isProcessing,
        handleDelete,
        handleEdit,
        isEditMode,
    } = useCrud({
        nama: "",
        tahun: "",
        is_active: 0,
    });

    const [search, setSearch] = useState("");

    // Filter data sebelum dikirim ke PaginationFrontEnd
    const filteredCurriculums = curriculums.filter((curriculum) => {
        const searchLower = search.toLowerCase();
        return (
            curriculum.nama.toLowerCase().includes(searchLower) ||
            curriculum.tahun.toLowerCase().includes(searchLower)
        );
    });

    // Custom handleSubmit untuk menangani status aktif
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Jika mode edit dan status diubah menjadi aktif
        if (isEditMode && formData.is_active === 1) {
            // Cek apakah ada kurikulum lain yang aktif
            const activeCurriculum = curriculums.find(
                (c) => c.is_active === 1 && c.id !== formData.id
            );

            if (activeCurriculum) {
                Toast.fire({
                    icon: "warning",
                    title: "Hanya satu kurikulum yang boleh aktif",
                    text: `Kurikulum "${activeCurriculum.nama}" masih aktif. Nonaktifkan terlebih dahulu.`,
                });
                return;
            }
        }

        // Jika mode tambah dan status aktif
        if (!isEditMode && formData.is_active === 1) {
            // Cek apakah ada kurikulum yang aktif
            const activeCurriculum = curriculums.find((c) => c.is_active === 1);

            if (activeCurriculum) {
                Toast.fire({
                    icon: "warning",
                    title: "Hanya satu kurikulum yang boleh aktif",
                    text: `Kurikulum "${activeCurriculum.nama}" masih aktif. Nonaktifkan terlebih dahulu.`,
                });
                return;
            }
        }

        // Lanjutkan dengan submit normal
        originalHandleSubmit(e, "/admin/kurikulum/");
    };

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={isEditMode ? "Edit Kurikulum" : "Tambah Kurikulum"}
            modalStyle="max-w-4xl"
        >
            <form onSubmit={handleSubmit}>
                <div className="flex flex-col justify-end mt-4">
                    <InputField
                        type="text"
                        id="nama"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        error={errors.nama}
                        placeholder="Masukkan Nama Kurikulum..."
                    />

                    <InputField
                        type="number"
                        id="tahun"
                        name="tahun"
                        value={formData.tahun}
                        onChange={handleChange}
                        error={errors.tahun}
                        placeholder="Masukkan Tahun Kurikulum..."
                    />

                    <SelectField
                        id="is_active"
                        name="is_active"
                        value={formData.is_active}
                        onChange={(selected) =>
                            handleChange({
                                target: {
                                    id: "is_active",
                                    value: selected.value,
                                },
                            })
                        }
                        options={[
                            { value: 1, label: "Aktif" },
                            { value: 0, label: "Tidak Aktif" },
                        ]}
                        placeholder="Pilih Status..."
                    />

                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none mt-3 cursor-pointer w-full"
                    >
                        {isProcessing
                            ? "Memproses..."
                            : isEditMode
                            ? "Update"
                            : "Simpan"}
                    </button>
                </div>
            </form>

            <div className="relative overflow-x-auto sm:rounded-lg mt-12">
                <div className="mb-4">
                    <InputField
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari berdasarkan nama atau tahun..."
                    />
                </div>
                <PaginationFrontEnd data={filteredCurriculums}>
                    {({ paginatedData }) => (
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Nama Kurikulum
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Tahun
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Status
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData?.map((curriculum) => (
                                    <tr
                                        key={curriculum.id}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {curriculum.nama}
                                        </td>
                                        <td className="px-6 py-4">
                                            {curriculum.tahun}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs ${
                                                    curriculum.is_active
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-red-100 text-red-800"
                                                }`}
                                            >
                                                {curriculum.is_active
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                type="button"
                                                className={`text-blue-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "edit kurikulum"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleEdit(curriculum)
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "edit kurikulum"
                                                    )
                                                }
                                            >
                                                <PencilIcon className="w-6 h-6" />
                                            </button>
                                            <button
                                                type="button"
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete kurikulum"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleDelete(
                                                        curriculum.id,
                                                        "/admin/kurikulum/"
                                                    )
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete kurikulum"
                                                    )
                                                }
                                            >
                                                <TrashIcon className="w-6 h-6" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </PaginationFrontEnd>
            </div>
        </Modal>
    );
};

export default CrudKurikulum;
