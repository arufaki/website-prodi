import { useState } from "react";
import FormModal from "../Elements/FormModal";
import InputField from "../Elements/InputField";
import useCrud from "../../hooks/useCrud";
import SelectField from "../Elements/SelectField";

const CreateThreadModal = ({ isModalOpen, setIsModalOpen }) => {
    const initialForm = {
        title: "",
        content: "",
        thread_image: null,
        category: "",
    };

    const [previewImage, setPreviewImage] = useState(null);

    const {
        handleSubmit,
        handleChange,
        handleFileChange: originalHandleFileChange,
        errors,
        isProcessing,
        formData,
        handleSelect,
        setFormData,
    } = useCrud(initialForm);

    // Override handleFileChange untuk menambahkan preview dan membuat image opsional
    const handleFileChange = (e, fieldName) => {
        const file = e.target.files[0];

        // Jika tidak ada file yang dipilih, set image ke null
        if (!file) {
            setFormData((prev) => ({ ...prev, thread_image: null }));
            setPreviewImage(null);
            return;
        }

        // Validasi tipe file
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/gif",
            "image/webp",
        ];
        if (!allowedTypes.includes(file.type)) {
            setFormData((prev) => ({ ...prev, thread_image: null }));
            setPreviewImage(null);
            return;
        }

        // Validasi ukuran file (2MB)
        const maxSize = 2 * 1024 * 1024; // 2MB dalam bytes
        if (file.size > maxSize) {
            setFormData((prev) => ({ ...prev, thread_image: null }));
            setPreviewImage(null);
            return;
        }

        // Jika validasi berhasil, set preview dan file
        const previewUrl = URL.createObjectURL(file);
        setPreviewImage(previewUrl);
        setFormData((prev) => ({ ...prev, thread_image: file }));
    };

    // Cleanup preview URL ketika modal ditutup
    const handleClose = () => {
        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }
        setPreviewImage(null);
        setFormData(initialForm); // Reset form ke kondisi awal
        setIsModalOpen(false);
    };

    // Handle submit form
    const handleFormSubmit = (e) => {
        e.preventDefault();

        // Validasi field wajib
        if (!formData.title.trim() || !formData.content.trim()) {
            return;
        }

        // Debug: Log data yang akan dikirim
        console.log("Data yang akan dikirim:", formData);
        console.log("File image:", formData.thread_image);

        // Jika semua validasi berhasil, submit form
        handleSubmit(e, "/forum/create");
    };

    return (
        <FormModal
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            onClose={handleClose}
            title="Mulai Diskusi Baru"
            onSubmit={handleFormSubmit}
            disabled={isProcessing}
        >
            <InputField
                label="Judul Diskusi"
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
                placeholder="Masukkan judul diskusi"
            />

            <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                    Konten Diskusi
                </label>
                <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    className={`bg-white border ${
                        errors.content ? "border-red-500" : "border-gray-300"
                    } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none`}
                    placeholder="Tulis konten diskusi Anda di sini..."
                    rows="6"
                />
                {errors.content && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.content}
                    </p>
                )}
            </div>

            <div className="mb-4">
                <SelectField
                    label="Kategori"
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={(option) => handleSelect(option, "category")}
                    error={errors.category}
                    placeholder="Pilih kategori diskusi"
                    options={[
                        { value: "akademik", label: "Akademik" },
                        { value: "kampus", label: "Kampus" },
                        { value: "organisasi", label: "Organisasi" },
                        { value: "event-kampus", label: "Event Kampus" },
                        { value: "tanya-jawab", label: "Tanya Jawab" },
                        { value: "lainnya", label: "Lainnya" },
                    ]}
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                    Gambar (Opsional)
                </label>
                <div className="flex flex-col gap-4">
                    {/* Preview Image */}
                    {previewImage && (
                        <div className="relative w-full h-48 rounded-lg overflow-hidden">
                            <img
                                src={previewImage}
                                alt="Preview"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    URL.revokeObjectURL(previewImage);
                                    setPreviewImage(null);
                                    setFormData((prev) => ({
                                        ...prev,
                                        thread_image: null,
                                    }));
                                    const fileInput =
                                        document.getElementById("image");
                                    if (fileInput) fileInput.value = "";
                                }}
                                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>
                    )}

                    {/* Upload Area */}
                    <div className="flex items-center justify-center w-full">
                        <label
                            htmlFor="image"
                            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer ${
                                previewImage
                                    ? "border-green-500 bg-green-50"
                                    : "border-gray-300 bg-white hover:bg-gray-100"
                            }`}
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
                                        Klik untuk upload
                                    </span>{" "}
                                    atau drag and drop
                                </p>
                                {formData.thread_image && !previewImage && (
                                    <p className="text-sm text-green-600">
                                        {formData.thread_image.name} ✅
                                    </p>
                                )}
                            </div>
                            <input
                                id="image"
                                name="image"
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) =>
                                    handleFileChange(e, "thread_image")
                                }
                            />
                        </label>
                    </div>
                </div>
                {errors.thread_image && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.thread_image}
                    </p>
                )}
            </div>
        </FormModal>
    );
};

export default CreateThreadModal;
