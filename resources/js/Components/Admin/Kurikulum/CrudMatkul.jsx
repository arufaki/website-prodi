import { CircleAlert, EyeIcon, PencilIcon, TrashIcon } from "lucide-react";
import InputField from "../../Elements/InputField";
import Modal from "../../Elements/Modal";
import SelectField from "../../Elements/SelectField";
import useCrud from "../../../hooks/useCrud";
import { useState } from "react";
import PaginationFrontEnd from "../../Elements/PaginationFrontEnd";

const CrudMatkul = ({ isModalOpen, setIsModalOpen, courses, auth }) => {
    const {
        formData,
        errors,
        handleChange,
        handleSubmit,
        isProcessing,
        handleDelete,
        handleEdit,
    } = useCrud({
        kode: "",
        nama: "",
        sks: "",
        is_required: null,
    });

    const [search, setSearch] = useState("");

    // Filter data sebelum dikirim ke PaginationFrontEnd
    const filteredCourses = courses.filter((course) => {
        const searchLower = search.toLowerCase();
        return (
            course.kode.toLowerCase().includes(searchLower) ||
            course.nama.toLowerCase().includes(searchLower) ||
            String(course.sks).includes(searchLower)
        );
    });

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Mata Kuliah"
            modalStyle="max-w-4xl"
        >
            <form onSubmit={(e) => handleSubmit(e, "/admin/courses/")}>
                <div className="flex flex-col justify-end mt-4">
                    <InputField
                        type="text"
                        id="kode"
                        name="kode"
                        value={formData.kode}
                        onChange={handleChange}
                        error={errors.kode}
                        placeholder="Masukkan Kode Mata Kuliah..."
                    />

                    <InputField
                        type="text"
                        id="nama"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        error={errors.nama}
                        placeholder="Masukkan Nama Mata Kuliah..."
                    />

                    <InputField
                        type="number"
                        id="sks"
                        name="sks"
                        value={formData.sks}
                        onChange={handleChange}
                        error={errors.sks}
                        placeholder="Masukkan SKS Mata Kuliah..."
                    />

                    <SelectField
                        id="is_required"
                        name="is_required"
                        value={formData.is_required}
                        onChange={(selected) =>
                            handleChange({
                                id: "is_required",
                                value: selected.value,
                            })
                        }
                        error={errors.is_required}
                        placeholder="Pilih Wajib/Pilihan"
                        options={[
                            { value: 1, label: "Wajib" },
                            { value: 0, label: "Pilihan" },
                        ]}
                    />
                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none mt-3 cursor-pointer w-full"
                    >
                        {isProcessing ? "Memproses..." : "Simpan"}
                    </button>
                </div>
            </form>

            <div className="relative overflow-x-auto sm:rounded-lg mt-12">
                <div className="mb-4">
                    <InputField
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari berdasarkan kode, nama, atau sks..."
                    />
                </div>
                <PaginationFrontEnd data={filteredCourses}>
                    {({ paginatedData }) => (
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        Kode Mata Kuliah
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Nama Mata Kuliah
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        SKS
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Wajib/Pilihan
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Prasyarat
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedData.map((course) => (
                                    <tr
                                        key={course.id}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {course.kode}
                                        </td>
                                        <td className="px-6 py-4">
                                            {course.nama}
                                        </td>
                                        <td className="px-6 py-4">
                                            {course.sks}
                                        </td>
                                        <td className="px-6 py-4 text-red-500">
                                            {course.is_required ? "*" : ""}
                                        </td>
                                        <td className="px-6 py-4 ">
                                            <div className="relative inline-block group">
                                                <CircleAlert className="cursor-pointer text-blue-700" />
                                                <div className="absolute left-1/2 -translate-x-1/2 mt-2 hidden group-hover:block z-50">
                                                    <div className="bg-white text-gray-800 text-sm rounded-lg px-6 py-3 min-w-64 max-w-md shadow-xl border border-gray-200">
                                                        <div className="text-xs font-semibold mb-3 text-gray-600 uppercase tracking-wide">
                                                            Mata Kuliah
                                                            Prasyarat :
                                                        </div>
                                                        {course.prerequisites &&
                                                        course.prerequisites
                                                            .length > 0 ? (
                                                            <div className="space-y-2">
                                                                {course.prerequisites
                                                                    .filter(
                                                                        (p) =>
                                                                            p
                                                                                ?.prerequisite_course
                                                                                ?.nama
                                                                    )
                                                                    .map(
                                                                        (
                                                                            p,
                                                                            index
                                                                        ) => (
                                                                            <div
                                                                                key={
                                                                                    index
                                                                                }
                                                                                className="bg-blue-50 text-blue-800 px-3 py-2 rounded-md border border-blue-200"
                                                                            >
                                                                                <div className="font-medium text-xs">
                                                                                    {
                                                                                        p
                                                                                            .prerequisite_course
                                                                                            .nama
                                                                                    }
                                                                                </div>
                                                                            </div>
                                                                        )
                                                                    )}
                                                            </div>
                                                        ) : (
                                                            <div className="text-gray-500 italic text-xs">
                                                                Tidak ada
                                                                prasyarat
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className={`text-blue-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "edit matkul"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "edit matkul"
                                                    )
                                                }
                                            >
                                                <PencilIcon
                                                    className="w-6 h-6"
                                                    onClick={() =>
                                                        handleEdit(course)
                                                    }
                                                />
                                            </button>
                                            <button
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete matkul"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete matkul"
                                                    )
                                                }
                                            >
                                                <TrashIcon
                                                    className="w-6 h-6"
                                                    onClick={() =>
                                                        handleDelete(
                                                            course.id,
                                                            "/admin/courses/"
                                                        )
                                                    }
                                                />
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

export default CrudMatkul;
