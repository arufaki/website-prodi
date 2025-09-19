import { Head } from "@inertiajs/react";
import useCrud from "../../hooks/useCrud";
import FormModal from "../../Components/Elements/FormModal";
import { Edit, Trash } from "react-feather";
import InputField from "../../Components/Elements/InputField";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { Toast } from "../../utils/toast";
import SelectField from "../../Components/Elements/SelectField";
import Pagination from "../../Components/Elements/Pagination";
import TableDataCount from "../../Components/Elements/TableDataCount";

const AdminNews = ({ news, auth }) => {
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
        handleEditorChange,
        handleSelect,
    } = useCrud({
        title: "",
        content: "",
        thumbnail: null,
        author_id: 0,
    });

    // fungsi validasi file
    const validateFile = (file) => {
        const maxSize = 2048 * 1024; // 2MB dalam bytes
        if (file.size > maxSize) {
            Toast.fire({
                icon: "warning",
                title: "Ukuran file terlalu besar. Maksimal 2MB",
            });
            return false;
        }
        return true;
    };

    // Override handleFileChange
    const handleFileChangeWithValidation = (e, fieldName) => {
        const file = e.target.files[0];
        if (file && validateFile(file)) {
            handleFileChange(e, fieldName);
        } else {
            e.target.value = null; // Reset input file
        }
    };

    return (
        <>
            <Head title="Berita" />

            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Daftar Berita</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer ${
                            !auth.permissions.includes("add berita")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("add berita")}
                    >
                        Tambah Berita
                    </button>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Thumbnail
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Judul
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Slug
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Content
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Author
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
                            {news.data.map((berita, index) => (
                                <tr
                                    key={index}
                                    className="bg-white text-center border-b border-gray-100"
                                >
                                    <td className="px-6 py-4">
                                        {berita.thumbnail && (
                                            <a
                                                target="__blank"
                                                href={
                                                    berita.thumbnail.startsWith(
                                                        "https://"
                                                    )
                                                        ? berita.thumbnail
                                                        : `/storage/${berita.thumbnail}`
                                                }
                                            >
                                                <img
                                                    src={
                                                        berita.thumbnail.startsWith(
                                                            "https://"
                                                        )
                                                            ? berita.thumbnail
                                                            : `/storage/${berita.thumbnail}`
                                                    }
                                                    alt="Thumbnail"
                                                    className="w-10 h-10 object-cover object-center rounded-full mx-auto"
                                                />
                                            </a>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {berita.title}
                                    </td>
                                    <td className="px-6 py-4">{berita.slug}</td>
                                    <td className="px-6 py-4">
                                        {berita.content}
                                    </td>

                                    <td className="px-6 py-4">
                                        {berita.author_id}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold
                                                ${
                                                    berita.status ===
                                                    "published"
                                                        ? "bg-green-100 text-green-700"
                                                        : ""
                                                }
                                                ${
                                                    berita.status === "draft"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : ""
                                                }
                                                ${
                                                    berita.status === "archived"
                                                        ? "bg-gray-200 text-gray-700"
                                                        : ""
                                                }
                                            `}
                                        >
                                            {berita.status
                                                .charAt(0)
                                                .toUpperCase() +
                                                berita.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 flex justify-center space-x-3">
                                        <button
                                            className={`text-blue-600 hover:underline cursor-pointer ${
                                                !auth.permissions.includes(
                                                    "edit berita"
                                                )
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }`}
                                            onClick={() => handleEdit(berita)}
                                            disabled={
                                                !auth.permissions.includes(
                                                    "edit berita"
                                                )
                                            }
                                        >
                                            <Edit />
                                        </button>
                                        <button
                                            className={`text-red-600 hover:underline cursor-pointer ${
                                                !auth.permissions.includes(
                                                    "delete berita"
                                                )
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleDelete(
                                                    berita.id,
                                                    "/admin/berita/"
                                                )
                                            }
                                            disabled={
                                                !auth.permissions.includes(
                                                    "delete berita"
                                                )
                                            }
                                        >
                                            <Trash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className="flex items-center justify-between p-4">
                        <TableDataCount data={news} />
                        <Pagination data={news} />
                    </div>

                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) => handleSubmit(e, "/admin/berita/")}
                        title={isEditMode ? "Edit Berita" : "Tambah Berita"}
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

                        {isEditMode ? (
                            <SelectField
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={(option) =>
                                    handleSelect(option, "status")
                                }
                                options={[
                                    { label: "Draft", value: "draft" },
                                    { label: "Published", value: "published" },
                                    { label: "Archived", value: "archived" },
                                ]}
                                error={errors.status}
                                placeholder="Pilih Status Berita..."
                            />
                        ) : null}

                        <div className="mb-4 w-full">
                            <CKEditor
                                editor={ClassicEditor}
                                data={formData.content || ""}
                                onChange={(event, editor) => {
                                    const contentData = editor.getData();
                                    handleEditorChange(contentData, "content");
                                }}
                                config={{
                                    licenseKey: "GPL",
                                    toolbar: [
                                        "heading",
                                        "|",
                                        "bold",
                                        "italic",
                                        "link",
                                        "bulletedList",
                                        "numberedList",
                                        "blockQuote",
                                        "|",
                                        "undo",
                                        "redo",
                                    ],
                                    placeholder:
                                        "Masukkan isi konten berita...",
                                }}
                            />
                            {errors.content && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.content}
                                </p>
                            )}
                        </div>
                        <div>
                            <div className="flex items-center justify-center w-full">
                                <label
                                    htmlFor="thumbnail"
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
                                        {isEditMode &&
                                        typeof formData.thumbnail ===
                                            "string" ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <p className="mb-2 text-sm text-gray-600">
                                                    thumbnail saat ini
                                                </p>
                                                <img
                                                    src={`${window.location.origin}/storage/${formData.thumbnail}`}
                                                    alt="Profil Dosen"
                                                    className="w-12 h-12 object-cover object-center rounded-md mx-auto"
                                                />
                                            </div>
                                        ) : (
                                            formData.thumbnail && (
                                                <p className="text-sm text-green-600">
                                                    {formData.thumbnail.name} ✅
                                                </p>
                                            )
                                        )}
                                    </div>
                                    <input
                                        id="thumbnail"
                                        name="thumbnail"
                                        type="file"
                                        className="hidden"
                                        onChange={(e) =>
                                            handleFileChangeWithValidation(
                                                e,
                                                "thumbnail"
                                            )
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

export default AdminNews;
