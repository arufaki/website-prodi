import { Head } from "@inertiajs/react";
import { Edit, Trash } from "react-feather";
import Modal from "../../Components/Elements/Modal";
import InputField from "../../Components/Elements/InputField";
import useCrud from "../../hooks/useCrud";

const Banner = ({ banners, auth }) => {
    const initialForm = {
        title: "",
        description: "",
        image: null,
    };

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
    } = useCrud(initialForm);

    return (
        <>
            <Head title="Banner" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Daftar Banner</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer ${
                            !auth.permissions.includes("add banner")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("add banner")}
                    >
                        Tambah Banner
                    </button>
                </div>

                <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                    <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Gambar
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Judul
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Deskripsi
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Aksi
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {banners.length > 0 ? (
                            banners
                                .slice()
                                .reverse()
                                .map((banner, index) => (
                                    <tr
                                        key={index}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {banner.image && (
                                                <a
                                                    target="__blank"
                                                    href={`/storage/${banner.image}`}
                                                >
                                                    <img
                                                        src={`/storage/${banner.image}`}
                                                        alt="Banner"
                                                        className="w-20 h-20 object-cover object-center rounded-lg mx-auto"
                                                    />
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {banner.title}
                                        </td>
                                        <td className="px-6 py-4">
                                            {banner.description}
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className={`text-blue-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "edit banner"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleEdit(banner)
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "edit banner"
                                                    )
                                                }
                                            >
                                                <Edit />
                                            </button>
                                            <button
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete banner"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleDelete(
                                                        banner.id,
                                                        "/admin/banner/"
                                                    )
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete banner"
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
                                <td colSpan={4} className="text-center p-4">
                                    Tidak ada data banner ditemukan.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal Tambah Banner */}
            <Modal
                isModalOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={isEditMode ? "Edit Banner" : "Tambah Banner"}
                modalStyle="max-w-2xl h-fit"
            >
                <form onSubmit={(e) => handleSubmit(e, "/admin/banner/")}>
                    <div className="space-y-4">
                        <InputField
                            label="Judul Banner"
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            error={errors.title}
                            placeholder="Masukkan judul banner"
                        />

                        <InputField
                            label="Deskripsi"
                            type="text"
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            error={errors.description}
                            placeholder="Masukkan deskripsi banner"
                        />

                        <div className="mb-4">
                            <label className="block text-gray-700 font-medium mb-1">
                                Gambar Banner
                            </label>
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
                                        <p className="text-xs text-gray-500 mb-2">
                                            Maksimal ukuran file: 2MB
                                        </p>
                                        {formData.image && (
                                            <p className="text-sm text-green-600">
                                                {typeof formData.image ===
                                                "object"
                                                    ? formData.image.name
                                                    : "Gambar terpilih"}{" "}
                                                ✅
                                            </p>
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

                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50"
                            >
                                {isProcessing ? "Menyimpan..." : "Simpan"}
                            </button>
                        </div>
                    </div>
                </form>
            </Modal>
        </>
    );
};

export default Banner;
