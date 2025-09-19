import { Head } from "@inertiajs/react";
import useCrud from "../../hooks/useCrud";
import { Clock, Edit, Play, Trash } from "react-feather";
import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import SelectField from "../../Components/Elements/SelectField";
import DatePickerComponent from "../../Components/Elements/DatePicker";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useState } from "react";
import "../../../css/content.css";
import TableDataCount from "../../Components/Elements/TableDataCount";
import Pagination from "../../Components/Elements/Pagination";
import trimTitle from "../../utils/trimText";

const AdminAnnouncement = ({ announcements, auth }) => {
    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        setFormData,
        errors,
        handleSelect,
        handleDateChange,
        handleChange,
        handleSubmit,
        handleEdit,
        handleDelete,
        handleEditorChange,
    } = useCrud({
        id: null,
        title: null,
        content: "",
        priority: "",
        start_date: "",
        finish_date: "",
    });

    const optionsPriority = [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
    ];

    return (
        <>
            <Head title="Pengumuman" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Daftar Pengumuman</h1>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer ${
                            !auth.permissions.includes("add pengumuman")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("add pengumuman")}
                    >
                        Tambah Pengumuman
                    </button>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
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
                                    Priority
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tanggal Dimulai
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tanggal Selesai
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {announcements.data &&
                            announcements.data.length > 0 ? (
                                announcements.data.map((pengumuman, index) => (
                                    <tr
                                        key={index}
                                        className="bg-white border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {pengumuman.title}
                                        </td>
                                        <td className="px-6 py-4">
                                            {pengumuman.slug}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: trimTitle(
                                                        pengumuman.content,
                                                        10
                                                    ),
                                                }}
                                            ></div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {pengumuman.priority}
                                        </td>
                                        <td className="px-6 py-4">
                                            {pengumuman.start_date}
                                        </td>
                                        <td className="px-6 py-4">
                                            {pengumuman.finish_date}
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className={`text-blue-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "edit pengumuman"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleEdit(pengumuman)
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "edit pengumuman"
                                                    )
                                                }
                                            >
                                                <Edit />
                                            </button>
                                            <button
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete pengumuman"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleDelete(
                                                        pengumuman.id,
                                                        "/admin/pengumuman/"
                                                    )
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete pengumuman"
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
                                        Tidak ada data pengumuman ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    <div className="flex items-center justify-between p-4">
                        <TableDataCount data={announcements} />
                        <Pagination data={announcements} />
                    </div>

                    <FormModal
                        onClose={() => setIsModalOpen(false)}
                        onSubmit={(e) => handleSubmit(e, "/admin/pengumuman/")}
                        title={
                            isEditMode ? "Edit Pengumuman" : "Tambah Pengumuman"
                        }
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
                                        "Masukkan isi konten pengumuman...",
                                }}
                            />
                            {errors.content && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        <SelectField
                            id="priority"
                            name="priority"
                            value={formData.priority}
                            onChange={(selected) =>
                                handleSelect(selected, "priority")
                            }
                            error={errors.priority}
                            options={optionsPriority}
                            placeholder="Pilih priority..."
                        />

                        <DatePickerComponent
                            id="start_date"
                            name="start_date"
                            value={formData.start_date} // Ambil dari formData
                            onChange={(date) =>
                                handleDateChange(date, "start_date")
                            }
                            placeholder="Masukkan Tanggal Dimulai..."
                        />

                        <DatePickerComponent
                            id="finish_date"
                            name="finish_date"
                            value={formData.finish_date} // Ambil dari formData
                            onChange={(date) =>
                                handleDateChange(date, "finish_date")
                            }
                            placeholder="Masukkan Tanggal Berakhir..."
                        />
                    </FormModal>
                </div>
            </div>
        </>
    );
};

export default AdminAnnouncement;
