import { useState } from "react";
import { Toast } from "../utils/toast";
import Swal from "sweetalert2";
import { router } from "@inertiajs/react";

const useCrud = (initialForm) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [dataList, setDataList] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        // Jika event dari SelectField
        if (e && e.value !== undefined) {
            setFormData({ ...formData, [e.id]: e.value });
            setErrors((prevErrors) => ({
                ...prevErrors,
                [e.id]: e.value.length === 0 ? "Field ini wajib diisi!" : "",
            }));
            return;
        }

        // Jika event dari input biasa
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });

        setErrors((prevErrors) => ({
            ...prevErrors,
            [id]: value.length === 0 ? "Field ini wajib diisi!" : "",
        }));
    };

    const handleDateChange = (date, fieldName) => {
        if (!date) {
            setFormData((prevData) => ({ ...prevData, [fieldName]: "" }));
            return;
        }

        const localDate = date.toLocaleDateString("fr-CA"); // Format YYYY-MM-DD
        setFormData((prevData) => ({ ...prevData, [fieldName]: localDate }));
    };

    const handleSelect = (selected, field) => {
        if (!selected) {
            setFormData({ ...formData, [field]: field === "tags" ? [] : "" });
        } else if (Array.isArray(selected)) {
            setFormData({
                ...formData,
                [field]: selected.map((item) => item.value),
            });
        } else {
            setFormData({ ...formData, [field]: selected.value });
        }
    };

    const handleEditorChange = (content, field) => {
        setFormData({ ...formData, [field]: content });
    };

    const handleFileChange = (e, fieldName) => {
        const file = e.target.files[0];

        if (!file) {
            setErrors({ ...errors, [fieldName]: "Harus upload gambar!" });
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
            setErrors({
                ...errors,
                [fieldName]:
                    "Format file harus jpeg, png, jpg, gif, atau webp!",
            });
            return;
        }

        // Validasi ukuran file (2MB = 2 * 1024 * 1024 bytes)
        const maxSize = 2 * 1024 * 1024; // 2MB dalam bytes
        if (file.size > maxSize) {
            setErrors({
                ...errors,
                [fieldName]: "Ukuran file maksimal 2MB!",
            });
            return;
        }

        // Jika semua validasi berhasil
        setFormData({ ...formData, [fieldName]: file });
        setErrors({ ...errors, [fieldName]: "" });
    };

    const handleSubmit = (e, url) => {
        e.preventDefault();
        setIsProcessing(true);

        // Cek jika ada field yang kosong kecuali 'id'
        const isEmptyField = Object.entries(formData).some(([key, val]) => {
            if (key === "id" || key === "published_at") return false;
            if (key === "thread_image") return false;
            // thumbnail wajib diisi hanya saat tambah data
            if (key === "thumbnail" && !isEditMode) return !val;
            // thumbnail boleh kosong saat edit
            if (key === "thumbnail" && isEditMode) return !val;
            return val === "" || val === null;
        });

        if (isEmptyField) {
            console.log(formData);
            Toast.fire({
                icon: "warning",
                title: "Semua data harus diisi.",
            });
            setIsProcessing(false);
            return;
        }

        // Buat FormData untuk pengiriman data, termasuk file
        const formDataToSend = new FormData();

        Object.entries(formData).forEach(([key, value]) => {
            // Handle thread_image khusus
            if (key === "thread_image") {
                // Hanya kirim jika ada file (instanceof File)
                if (value instanceof File) {
                    formDataToSend.append(key, value);
                }
                return;
            }

            // Khusus thumbnail, hanya kirim kalau File (bukan string path lama)
            if (key === "thumbnail" && typeof value === "string") return;

            // Khusus image banner, hanya kirim kalau File (bukan string path lama)
            if (key === "image" && typeof value === "string") return;

            if (typeof value === "boolean") {
                value = value ? "1" : "0";
            }

            // Khusus untuk tags, pastikan hanya mengirim array ID
            if (key === "tags") {
                if (Array.isArray(value)) {
                    // Ambil hanya value (ID) dari setiap tag object
                    const tagIds = value.map((tag) => tag.value || tag);
                    tagIds.forEach((tagId, index) => {
                        formDataToSend.append(`tags[${index}]`, tagId);
                    });
                }
                return;
            }

            if (key === "questions") {
                value.forEach((question, qIndex) => {
                    Object.entries(question).forEach(([qKey, qVal]) => {
                        if (Array.isArray(qVal)) {
                            qVal.forEach((opt, oIndex) => {
                                formDataToSend.append(
                                    `questions[${qIndex}][${qKey}][${oIndex}]`,
                                    opt
                                );
                            });
                        } else {
                            formDataToSend.append(
                                `questions[${qIndex}][${qKey}]`,
                                qVal
                            );
                        }
                    });
                });
            } else {
                formDataToSend.append(key, value);
            }
        });

        if (isEditMode) {
            // Jika edit mode, tambahkan _method untuk PUT
            formDataToSend.append("_method", "PUT");

            router.post(`${url}${formData.id}`, formDataToSend, {
                headers: { "Content-Type": "multipart/form-data" },
                onSuccess: () => {
                    console.log("success");
                    setIsModalOpen(false);
                    setIsEditMode(false);
                    setFormData(initialForm);
                },
                onError: () => {
                    console.log("error:", errors);
                },
                onFinish: () => {
                    setIsProcessing(false);
                },
            });
        } else {
            console.log(...formDataToSend.entries());
            // Jika tambah data baru
            router.post(url, formDataToSend, {
                headers: { "Content-Type": "multipart/form-data" },
                onSuccess: () => {
                    console.log("success");
                    setIsModalOpen(false);
                    setIsEditMode(false);
                    setFormData(initialForm);
                },
                onError: () => {
                    console.log("error:", errors);
                },
                onFinish: () => {
                    setIsProcessing(false);
                },
            });
        }
    };

    const handleEdit = (data) => {
        setIsEditMode(true);
        setIsModalOpen(true);

        // Format tags untuk select field dan gabungkan dengan data yang sudah ada
        const formattedData = {
            ...formData, // Pertahankan data yang sudah ada
            ...data, // Override dengan data baru
            tags: data.tags
                ? data.tags.map((tag) => ({
                      value: tag.id || tag,
                      label: tag.name || tag,
                  }))
                : [],
        };

        setFormData(formattedData);
    };

    const handleDelete = (id, url) => {
        Swal.fire({
            title: "Yakin ingin menghapus data ini?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Hapus",
            cancelButtonText: "Batal",
            reverseButtons: true,
            confirmButtonColor: "#e7000b",
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(
                    `${url}${id}`,
                    { _method: "delete" },
                    {
                        onSuccess: () => {
                            Swal.fire(
                                "Terhapus!",
                                "Data berhasil dihapus.",
                                "success"
                            );
                        },
                        onError: (error) => {
                            Swal.fire("Gagal!", "Data gagal dihapus.", "error");
                        },
                    }
                );
            }
        });
    };

    return {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        dataList,
        formData,
        errors,
        setErrors,
        setIsEditMode,
        setFormData,
        handleDateChange,
        handleChange,
        handleSelect,
        handleFileChange,
        handleSubmit,
        handleEdit,
        handleDelete,
        handleEditorChange,
    };
};

export default useCrud;
