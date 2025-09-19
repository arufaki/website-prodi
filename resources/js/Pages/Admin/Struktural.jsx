import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import { Edit, Trash } from "react-feather";
import { Head } from "@inertiajs/react";
import useCrud from "../../hooks/useCrud";

const AdminStruktural = ({ structurals, auth }) => {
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
        nidn: "",
        name: "",
        department: "",
        position: "",
        last_education: "",
        research_field: "",
        greeting_message: "",
        image: "",
    });
    return (
        <>
            <Head title="Struktural" />

            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Daftar Struktural</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 mt-3 cursor-pointer ${
                            !auth.permissions.includes("add structural")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("add structural")}
                    >
                        Tambah Struktural
                    </button>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    NIDN
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Nama Dosen
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Jabatan
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Image
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {structurals.length > 0 ? (
                                structurals.map((structural, index) => (
                                    <tr
                                        key={index}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {structural.nidn}
                                        </td>
                                        <td className="px-6 py-4">
                                            {structural.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            {structural.department}
                                        </td>
                                        <td className="px-6 py-4">
                                            {structural.image && (
                                                <a
                                                    target="__blank"
                                                    href={`${window.location.origin}/storage/${structural.image}`}
                                                >
                                                    <img
                                                        src={`${window.location.origin}/storage/${structural.image}`}
                                                        alt="Profil Dosen"
                                                        className="w-10 h-10 object-cover object-center rounded-full mx-auto"
                                                    />
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className={`text-blue-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "edit structural"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleEdit(structural)
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "edit structural"
                                                    )
                                                }
                                            >
                                                <Edit />
                                            </button>
                                            <button
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete structural"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleDelete(
                                                        structural.id,
                                                        "/admin/struktural/"
                                                    )
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete structural"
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
                                    <td colSpan={5} className="text-center p-4">
                                        Tidak ada data struktural ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) => handleSubmit(e, "/admin/struktural/")}
                        title={
                            isEditMode ? "Edit Struktural" : "Tambah Struktural"
                        }
                        isModalOpen={isModalOpen}
                        setIsModalOpen={setIsModalOpen}
                        disabled={isProcessing}
                        modalStyle="max-w-3xl h-fit"
                    >
                        <div className="flex flex-row gap-3">
                            <InputField
                                type="number"
                                id="nidn"
                                name="nidn"
                                value={formData.nidn}
                                onChange={handleChange}
                                error={errors.nidn}
                                placeholder="Masukkan NIDN"
                            />
                            <InputField
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                error={errors.name}
                                placeholder="Masukkan Nama Dosen"
                            />
                        </div>

                        <div className="flex flex-row gap-3">
                            <InputField
                                type="text"
                                id="department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                error={errors.department}
                                placeholder="Masukkan Jabatan Dosen"
                            />

                            <InputField
                                type="text"
                                id="position"
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                error={errors.position}
                                placeholder="Masukkan Posisi/Jabatan"
                            />
                        </div>

                        <div className="flex flex-row gap-3">
                            <InputField
                                type="text"
                                id="last_education"
                                name="last_education"
                                value={formData.last_education}
                                onChange={handleChange}
                                error={errors.last_education}
                                placeholder="Masukkan Pendidikan Terakhir"
                            />

                            <InputField
                                type="text"
                                id="research_field"
                                name="research_field"
                                value={formData.research_field}
                                onChange={handleChange}
                                error={errors.research_field}
                                placeholder="Masukkan Bidang Penelitian"
                            />
                        </div>

                        <div className="mb-4 w-full">
                            <textarea
                                id="greeting_message"
                                name="greeting_message"
                                value={formData.greeting_message}
                                onChange={handleChange}
                                rows={4}
                                className={`bg-white border ${
                                    errors.greeting_message
                                        ? "border-red-500"
                                        : "border-gray-300"
                                } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none`}
                                placeholder="Masukkan Pesan Sambutan"
                            />
                            {errors.greeting_message && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.greeting_message}
                                </p>
                            )}
                        </div>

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
                                                    Image saat ini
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
            </div>
        </>
    );
};

export default AdminStruktural;
