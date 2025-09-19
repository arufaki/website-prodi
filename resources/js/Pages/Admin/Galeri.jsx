import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import { Head } from "@inertiajs/react";
import useCrud from "../../hooks/useCrud";
import "../../../css/content.css";
import SelectField from "../../Components/Elements/SelectField";

const options = [
    { value: "foto", label: "foto" },
    { value: "video", label: "video" },
];
const AdminGalleri = ({ galeris }) => {
    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        handleSelect,
        handleChange,
        handleFileChange,
        handleSubmit,
        handleEdit,
        handleDelete,
    } = useCrud({
        id: null,
        title: "",
        category: null,
        image: null,
        uploaded_by: 0,
    });

    return (
        <>
            <Head title="Galeri" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Daftar Galeri</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer"
                    >
                        Tambah Galeri
                    </button>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg mt-2">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th className="px-6 py-3">Gambar</th>
                                <th className="px-6 py-3">Judul</th>
                                <th className="px-6 py-3">Diupload Oleh</th>
                                <th className="px-6 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {galeris.length > 0 ? (
                                galeris.map((item, index) => (
                                    <tr
                                        key={index}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {item.image && (
                                                <a
                                                    target="_blank"
                                                    href={`/storage/${item.image}`}
                                                >
                                                    <img
                                                        src={`/storage/${item.image}`}
                                                        alt={item.title}
                                                        className="w-10 h-10 object-cover rounded-full mx-auto"
                                                    />
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.title}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.uploaded_by}
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className="text-blue-600 hover:underline cursor-pointer"
                                                onClick={() => handleEdit(item)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="text-red-600 hover:underline cursor-pointer"
                                                onClick={() =>
                                                    handleDelete(
                                                        item.id,
                                                        "/admin/galeri/"
                                                    )
                                                }
                                            >
                                                Hapus
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="text-center p-4">
                                        Tidak ada data galeri ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <FormModal
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={(e) => handleSubmit(e, "/admin/galeri/")}
                    title={isEditMode ? "Edit Galeri" : "Tambah Galeri"}
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    disabled={isProcessing}
                >
                    <InputField
                        type="text"
                        id="title"
                        value={formData.title}
                        onChange={handleChange}
                        error={errors.title}
                        placeholder="Masukkan Judul"
                    />

                    <SelectField
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={(selected) =>
                            handleSelect(selected, "category")
                        }
                        error={errors.category}
                        options={options}
                        placeholder="Pilih kategori..."
                    />

                    <div>
                        <div className="flex items-center justify-center w-full">
                            <label
                                htmlFor="image"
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
                                    typeof formData.image === "string" ? (
                                        <div className="flex flex-col items-center gap-2">
                                            <p className="mb-2 text-sm text-gray-600">
                                                image saat ini
                                            </p>
                                            <img
                                                src={`${window.location.origin}/storage/${formData.image}`}
                                                alt="Profil Dosen"
                                                className="w-12 h-12 object-cover object-center rounded-md mx-auto"
                                            />
                                        </div>
                                    ) : (
                                        formData.image && (
                                            <p className="text-sm text-green-600">
                                                {formData.image.name} ✅
                                            </p>
                                        )
                                    )}
                                </div>
                                <input
                                    id="image"
                                    name="image"
                                    type="file"
                                    className="hidden"
                                    onChange={(e) =>
                                        handleFileChange(e, "image")
                                    }
                                />
                            </label>
                        </div>

                        {errors.image && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.image}
                            </p>
                        )}
                    </div>
                </FormModal>
            </div>
        </>
    );
};

export default AdminGalleri;
