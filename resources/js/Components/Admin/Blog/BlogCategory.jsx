import { useState } from "react";
import { Edit, Trash, ChevronDown, ChevronUp } from "react-feather";
import Pagination from "../../Elements/Pagination";
import TableDataCount from "../../Elements/TableDataCount";
import useCrud from "../../../hooks/useCrud";
import FormModal from "../../Elements/FormModal";
import InputField from "../../Elements/InputField";

const BlogCategory = ({ categories, auth }) => {
    const {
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
    } = useCrud({
        name: "",
    });

    const [open, setOpen] = useState(false);

    return (
        <div className="mt-6">
            {/* Header Collapsible */}
            <div
                className="flex items-center justify-between shadow-lg border border-gray-100 rounded-xl px-6 py-3 cursor-pointer select-none"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className="text-xl font-bold">Daftar Kategori</span>
                {open ? <ChevronUp size={32} /> : <ChevronDown size={32} />}
            </div>

            {/* Panel Content */}
            {open && (
                <div className="p-6 rounded-xl shadow-lg border border-gray-100 mt-2">
                    <div className="flex items-center justify-end">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer ${
                                !auth.permissions.includes("add category")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={
                                !auth.permissions.includes("add category")
                            }
                        >
                            Tambah Kategori
                        </button>
                    </div>
                    <div className="relative overflow-x-auto sm:rounded-lg">
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th className="px-6 py-3">Nama</th>
                                    <th className="px-6 py-3">Slug</th>
                                    <th className="px-6 py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.data.length > 0 ? (
                                    categories.data.map((cat, index) => (
                                        <tr
                                            key={cat.id}
                                            className="bg-white text-center border-b border-gray-100"
                                        >
                                            <td className="px-6 py-4">
                                                {cat.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                {cat.slug}
                                            </td>
                                            <td className="px-6 py-4 flex justify-center space-x-3">
                                                <button
                                                    className={`text-blue-600 hover:underline cursor-pointer ${
                                                        !auth.permissions.includes(
                                                            "edit category"
                                                        )
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }`}
                                                    disabled={
                                                        !auth.permissions.includes(
                                                            "edit category"
                                                        )
                                                    }
                                                    onClick={() =>
                                                        handleEdit(cat)
                                                    }
                                                >
                                                    <Edit />
                                                </button>
                                                <button
                                                    className={`text-red-600 hover:underline cursor-pointer ${
                                                        !auth.permissions.includes(
                                                            "delete category"
                                                        )
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }`}
                                                    disabled={
                                                        !auth.permissions.includes(
                                                            "delete category"
                                                        )
                                                    }
                                                    onClick={() =>
                                                        handleDelete(
                                                            cat.id,
                                                            "/admin/blog-category/"
                                                        )
                                                    }
                                                >
                                                    <Trash />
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
                                            Tidak ada data kategori ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {/* Pagination */}
                        <div className="flex items-center justify-between p-4">
                            <TableDataCount data={categories} />
                            <Pagination data={categories} />
                        </div>
                    </div>
                    {/* Modal Tambah/Edit Kategori */}
                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) =>
                            handleSubmit(e, "/admin/blog-category/")
                        }
                        title={isEditMode ? "Edit Kategori" : "Tambah Kategori"}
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
                            placeholder="Masukkan Nama Kategori"
                        />
                    </FormModal>
                </div>
            )}
        </div>
    );
};

export default BlogCategory;
