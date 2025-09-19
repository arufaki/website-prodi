import useCrud from "../../../hooks/useCrud";
import FormModal from "../../Elements/FormModal";
import InputField from "../../Elements/InputField";
import SelectField from "../../Elements/SelectField";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import React from "react";

const CreateAgenda = ({ isModalOpen, setIsModalOpen, editData = null }) => {
    const {
        isProcessing,
        formData,
        errors,
        handleChange,
        handleSubmit,
        handleEditorChange,
        setFormData,
    } = useCrud({
        judul: "",
        deskripsi: "",
        tanggal_mulai: "",
        tanggal_selesai: "",
        lokasi: "",
        status: "akan_datang",
    });

    // Set form data when editData changes
    React.useEffect(() => {
        if (editData) {
            setFormData({
                judul: editData.judul,
                deskripsi: editData.deskripsi,
                tanggal_mulai: editData.tanggal_mulai,
                tanggal_selesai: editData.tanggal_selesai,
                lokasi: editData.lokasi,
                status: editData.status,
            });
        }
    }, [editData]);

    const statusOptions = [
        { value: "akan_datang", label: "Akan Datang" },
        { value: "sedang_berlangsung", label: "Sedang Berlangsung" },
        { value: "selesai", label: "Selesai" },
    ];

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const url = editData ? `/admin/agenda/${editData.id}` : "/admin/agenda";
        const method = editData ? "PUT" : "POST";
        await handleSubmit(e, url, method);
    };

    return (
        <FormModal
            title={editData ? "Edit Agenda" : "Tambah Agenda"}
            onSubmit={handleFormSubmit}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            isProcessing={isProcessing}
        >
            <div className="space-y-4">
                <InputField
                    label="Judul Agenda"
                    type="text"
                    id="judul"
                    value={formData.judul}
                    onChange={handleChange}
                    error={errors.judul}
                />

                <div className="mb-4 w-full">
                    <label
                        htmlFor="deskripsi"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Deskripsi
                    </label>
                    <CKEditor
                        editor={ClassicEditor}
                        data={formData.deskripsi || ""}
                        onChange={(event, editor) => {
                            const contentData = editor.getData();
                            handleEditorChange(contentData, "deskripsi");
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
                            placeholder: "Masukkan deskripsi agenda...",
                        }}
                    />
                    {errors.deskripsi && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.deskripsi}
                        </p>
                    )}
                </div>

                <InputField
                    label="Tanggal Mulai"
                    type="datetime-local"
                    id="tanggal_mulai"
                    value={formData.tanggal_mulai}
                    onChange={handleChange}
                    error={errors.tanggal_mulai}
                />

                <InputField
                    label="Tanggal Selesai"
                    type="datetime-local"
                    id="tanggal_selesai"
                    value={formData.tanggal_selesai}
                    onChange={handleChange}
                    error={errors.tanggal_selesai}
                />

                <InputField
                    label="Lokasi"
                    type="text"
                    id="lokasi"
                    value={formData.lokasi}
                    onChange={handleChange}
                    error={errors.lokasi}
                />

                <SelectField
                    label="Status"
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={(selected) =>
                        handleChange({
                            target: { name: "status", value: selected.value },
                        })
                    }
                    options={statusOptions}
                    error={errors.status}
                    placeholder="Pilih status..."
                />
            </div>
        </FormModal>
    );
};

export default CreateAgenda;
