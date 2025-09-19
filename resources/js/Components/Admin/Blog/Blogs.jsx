import {
    Clock,
    Edit,
    Play,
    Trash,
    ChevronDown,
    ChevronUp,
} from "react-feather";
import Pagination from "../../Elements/Pagination";
import TableDataCount from "../../Elements/TableDataCount";
import useCrud from "../../../hooks/useCrud";
import { useState } from "react";
import FormModal from "../../Elements/FormModal";
import InputField from "../../Elements/InputField";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import SelectField from "../../Elements/SelectField";
import Modal from "../../Elements/Modal";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import Divider from "../../Elements/Divider";
import dayjs from "dayjs";
import "dayjs/locale/id"; // Import locale Indonesia
import {
    ChevronDownIcon,
    ChevronUpIcon,
    Edit2Icon,
    PlayIcon,
    Trash2Icon,
} from "lucide-react";
import { usePage } from "@inertiajs/react";

// Set locale ke Indonesia
dayjs.locale("id");

const Blogs = ({ blogs, categoriesAll, tagsAll, auth }) => {
    // Mapping kategori dan tag ke option select
    const categoryOptions = categoriesAll
        ? categoriesAll.map((cat) => ({ value: cat.id, label: cat.name }))
        : [];

    const tagOptions = tagsAll
        ? tagsAll.map((tag) => ({ value: tag.id, label: tag.name }))
        : [];

    const user = usePage().props.auth.user;

    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        handleChange,
        handleSelect,
        handleFileChange,
        handleSubmit,
        handleEdit,
        handleDelete,
        handleEditorChange,
    } = useCrud({
        id: null,
        title: "",
        content: "",
        category_id: null,
        tags: [],
        user_id: user?.id || 0,
        thumbnail: "",
    });

    const [isContentOpen, setContentOpen] = useState({
        open: false,
        blog: {},
    });

    const [open, setOpen] = useState(false);

    return (
        <div className="mt-6">
            {/* Header Collapsible */}
            <div
                className="flex items-center justify-between shadow-lg border border-gray-100 rounded-xl px-6 py-3 cursor-pointer select-none"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className="text-xl font-bold">Daftar Blog</span>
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
                            className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer ${
                                !auth.permissions.includes("add blog")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={!auth.permissions.includes("add blog")}
                        >
                            Tambah Blog
                        </button>
                    </div>
                    <div className="relative overflow-x-auto sm:rounded-lg">
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th className="px-6 py-3">Thumbnail</th>
                                    <th className="px-6 py-3">Judul</th>
                                    <th className="px-6 py-3">Kategori</th>
                                    <th className="px-6 py-3">Tag</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {blogs.data && blogs.data.length > 0 ? (
                                    blogs.data.map((blog, index) => {
                                        // Tampilkan nama kategori dan tag
                                        const tagNames =
                                            blog.tags &&
                                            Array.isArray(blog.tags)
                                                ? blog.tags.map((t) => t.name)
                                                : typeof blog.tags === "string"
                                                ? blog.tags.split(",")
                                                : [];
                                        return (
                                            <tr
                                                key={index}
                                                className="bg-white text-center border-b border-gray-100"
                                            >
                                                <td className="px-6 py-4">
                                                    {blog.thumbnail && (
                                                        <a
                                                            target="_blank"
                                                            href={
                                                                blog.thumbnail.startsWith(
                                                                    "https://"
                                                                )
                                                                    ? blog.thumbnail
                                                                    : `/storage/${blog.thumbnail}`
                                                            }
                                                        >
                                                            <img
                                                                src={
                                                                    blog.thumbnail.startsWith(
                                                                        "https://"
                                                                    )
                                                                        ? blog.thumbnail
                                                                        : `/storage/${blog.thumbnail}`
                                                                }
                                                                alt={blog.title}
                                                                className="w-10 h-10 object-cover rounded-full mx-auto"
                                                            />
                                                        </a>
                                                    )}
                                                </td>
                                                <td className="px-2 py-4">
                                                    <p className="line-clamp-3">
                                                        {blog.title}
                                                    </p>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2 py-1 rounded-full bg-purple-500 text-xs text-white">
                                                        {blog.category
                                                            ? blog.category.name
                                                            : "-"}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 flex gap-1 justify-center">
                                                    {tagNames.map(
                                                        (text, idx) => (
                                                            <span
                                                                key={idx}
                                                                className="px-2 py-1 rounded-full bg-purple-500 text-xs text-white"
                                                            >
                                                                {text}
                                                            </span>
                                                        )
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs text-white ${
                                                            blog.status ===
                                                            "draft"
                                                                ? "bg-yellow-500"
                                                                : blog.status ===
                                                                  "published"
                                                                ? "bg-green-500"
                                                                : "bg-gray-500"
                                                        }`}
                                                    >
                                                        {blog.status === "draft"
                                                            ? "Draft"
                                                            : blog.status ===
                                                              "published"
                                                            ? "Published"
                                                            : "Archived"}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 flex justify-center space-x-3">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setContentOpen({
                                                                open: true,
                                                                blog: blog,
                                                            })
                                                        }
                                                        className="text-purple-600 hover:underline cursor-pointer"
                                                    >
                                                        <PlayIcon />
                                                    </button>
                                                    <button
                                                        className={`text-blue-600 hover:underline cursor-pointer ${
                                                            !auth.permissions.includes(
                                                                "edit blog"
                                                            )
                                                                ? "opacity-50 cursor-not-allowed"
                                                                : ""
                                                        }`}
                                                        onClick={() =>
                                                            handleEdit(blog)
                                                        }
                                                        disabled={
                                                            !auth.permissions.includes(
                                                                "edit blog"
                                                            )
                                                        }
                                                    >
                                                        <Edit2Icon />
                                                    </button>
                                                    <button
                                                        className={`text-red-600 hover:underline cursor-pointer ${
                                                            !auth.permissions.includes(
                                                                "delete blog"
                                                            )
                                                                ? "opacity-50 cursor-not-allowed"
                                                                : ""
                                                        }`}
                                                        onClick={() =>
                                                            handleDelete(
                                                                blog.id,
                                                                "/admin/blog/"
                                                            )
                                                        }
                                                        disabled={
                                                            !auth.permissions.includes(
                                                                "delete blog"
                                                            )
                                                        }
                                                    >
                                                        <Trash2Icon />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center p-4"
                                        >
                                            Tidak ada data blog ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="flex items-center justify-between p-4">
                            <TableDataCount data={blogs} />
                            <Pagination data={blogs} />
                        </div>
                    </div>
                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) => {
                            handleSubmit(e, "/admin/blog/");
                        }}
                        title={isEditMode ? "Edit Blog" : "Tambah Blog"}
                        isModalOpen={isModalOpen}
                        setIsModalOpen={setIsModalOpen}
                        disabled={isProcessing}
                    >
                        <InputField
                            type="text"
                            id="title"
                            value={formData.title || ""}
                            onChange={handleChange}
                            error={errors.title}
                            placeholder="Masukkan Judul"
                        />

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

                        <SelectField
                            id="category_id"
                            name="category_id"
                            value={formData.category_id}
                            onChange={(selected) =>
                                handleSelect(selected, "category_id")
                            }
                            error={errors.category_id}
                            options={categoryOptions}
                            placeholder="Pilih kategori..."
                        />

                        <SelectField
                            id="tags"
                            name="tags"
                            value={formData.tags}
                            onChange={(selected) => {
                                handleSelect(selected, "tags");
                            }}
                            error={errors.tags}
                            options={tagOptions}
                            isMulti={true}
                            placeholder="Pilih tag..."
                        />

                        {isEditMode && (
                            <SelectField
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={(selected) =>
                                    handleSelect(selected, "status")
                                }
                                error={errors.status}
                                options={[
                                    { value: "draft", label: "Draft" },
                                    { value: "published", label: "Published" },
                                    { value: "archived", label: "Archived" },
                                ]}
                                placeholder="Pilih status..."
                            />
                        )}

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
                                        {isEditMode &&
                                        typeof formData.thumbnail ===
                                            "string" ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <p className="mb-2 text-sm text-gray-600">
                                                    thumbnail saat ini
                                                </p>
                                                <img
                                                    src={`${window.location.origin}/storage/${formData.thumbnail}`}
                                                    alt="Thumbnail"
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
                                            handleFileChange(e, "thumbnail")
                                        }
                                    />
                                </label>
                            </div>

                            {errors.thumbnail && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.thumbnail}
                                </p>
                            )}
                        </div>
                    </FormModal>

                    <Modal
                        isModalOpen={isContentOpen.open}
                        onClose={() =>
                            setContentOpen({ open: false, blog: {} })
                        }
                        modalStyle="max-w-3xl"
                    >
                        <p className="text-xl font-bold mb-4">Preview</p>
                        <Divider style="bg-gray-200" />
                        <div className="mt-4">
                            <h1 className="text-3xl font-bold mb-4">
                                {isContentOpen.blog.title}
                            </h1>
                            <img
                                src={
                                    isContentOpen.blog?.thumbnail?.startsWith(
                                        "https://"
                                    )
                                        ? isContentOpen.blog.thumbnail
                                        : `/storage/${isContentOpen.blog.thumbnail}`
                                }
                                alt={isContentOpen.blog.title}
                                className="w-full object-cover rounded-xl"
                            />

                            <div className="flex gap-4 mt-4 mb-2 text-sm text-gray-500">
                                <p>
                                    By{" "}
                                    {isContentOpen.blog.author_id == 0
                                        ? "Admin SI"
                                        : isContentOpen.blog.author_id}
                                </p>

                                <div className="flex gap-1 items-center">
                                    <Clock className="h-4 w-4" />
                                    <p>
                                        {isContentOpen.blog.published_at
                                            ? dayjs(
                                                  isContentOpen.blog
                                                      .published_at
                                              ).format(
                                                  "dddd, D MMMM YYYY HH:mm"
                                              )
                                            : dayjs(
                                                  isContentOpen.blog.created_at
                                              ).format(
                                                  "dddd, D MMMM YYYY HH:mm"
                                              )}
                                    </p>
                                </div>
                            </div>

                            <div
                                dangerouslySetInnerHTML={{
                                    __html: isContentOpen.blog.content,
                                }}
                            ></div>
                        </div>
                    </Modal>
                </div>
            )}
        </div>
    );
};

export default Blogs;
