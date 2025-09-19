import { useState, useEffect } from "react";
import { Plus, Trash2, BookOpen, AlertCircle, Search } from "lucide-react";
import Modal from "../../Elements/Modal";
import SelectField from "../../Elements/SelectField";
import { router } from "@inertiajs/react";
import { Toast } from "../../../utils/toast";
import Swal from "sweetalert2";

const SetPrasyarat = ({
    isModalOpen,
    setIsModalOpen,
    selectedCourse,
    setSelectedCourse,
    courses,
}) => {
    const [prerequisites, setPrerequisites] = useState([]);
    const [selectedPrerequisite, setSelectedPrerequisite] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isAddingPrerequisite, setIsAddingPrerequisite] = useState(false);
    const [courseSearch, setCourseSearch] = useState("");

    // Filter courses untuk search
    const filteredCourses =
        courses?.filter((course) => {
            const searchTerm = courseSearch.toLowerCase();
            return (
                course.kode.toLowerCase().includes(searchTerm) ||
                course.nama.toLowerCase().includes(searchTerm)
            );
        }) || [];

    // Filter courses yang bisa dijadikan prasyarat
    const availablePrerequisiteCourses =
        courses?.filter((course) => {
            if (!selectedCourse) return false;
            if (course.id === selectedCourse.id) return false;

            // Exclude courses yang sudah menjadi prasyarat
            const isAlreadyPrerequisite = prerequisites.some(
                (prereq) => prereq.prerequisite_course.id === course.id
            );

            return !isAlreadyPrerequisite;
        }) || [];

    // Load prerequisites saat modal dibuka atau course berubah
    useEffect(() => {
        if (isModalOpen && selectedCourse?.id) {
            loadPrerequisites();
        } else {
            setPrerequisites([]);
        }
    }, [isModalOpen, selectedCourse?.id]);

    // Reset form saat modal ditutup
    useEffect(() => {
        if (!isModalOpen) {
            resetForm();
        }
    }, [isModalOpen]);

    const resetForm = () => {
        setPrerequisites([]);
        setSelectedPrerequisite("");
        setCourseSearch("");
        setIsLoading(false);
        setIsAddingPrerequisite(false);
    };

    const loadPrerequisites = async () => {
        if (!selectedCourse?.id) return;

        setIsLoading(true);
        try {
            const response = await fetch(
                `/admin/courses/${selectedCourse.id}/prerequisites`,
                {
                    method: "GET",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                        "X-Requested-With": "XMLHttpRequest",
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (data.success) {
                setPrerequisites(data.prerequisites || []);
            } else {
                throw new Error(data.message || "Failed to load prerequisites");
            }
        } catch (error) {
            console.error("Error loading prerequisites:", error);
            Toast.fire({
                icon: "error",
                title: "Gagal memuat data prasyarat",
                text: error.message || "Terjadi kesalahan saat memuat data",
            });
            setPrerequisites([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddPrerequisite = () => {
        if (!selectedCourse?.id) {
            Toast.fire({
                icon: "warning",
                title: "Pilih matakuliah terlebih dahulu",
            });
            return;
        }

        if (!selectedPrerequisite) {
            Toast.fire({
                icon: "warning",
                title: "Pilih matakuliah prasyarat terlebih dahulu",
            });
            return;
        }

        setIsAddingPrerequisite(true);

        router.post(
            "/admin/course-prerequisites",
            {
                course_id: selectedCourse.id,
                prerequisite_course_id: selectedPrerequisite,
            },
            {
                onSuccess: (page) => {
                    Toast.fire({
                        icon: "success",
                        title: "Prasyarat berhasil ditambahkan",
                    });
                    loadPrerequisites();
                    setSelectedPrerequisite("");
                },
                onError: (errors) => {
                    console.error("Add prerequisite error:", errors);
                    const errorMessage =
                        errors.message ||
                        errors.prerequisite_course_id?.[0] ||
                        errors.course_id?.[0] ||
                        "Terjadi kesalahan saat menambahkan prasyarat";

                    Toast.fire({
                        icon: "error",
                        title: "Gagal menambahkan prasyarat",
                        text: errorMessage,
                    });
                },
                onFinish: () => {
                    setIsAddingPrerequisite(false);
                },
            }
        );
    };

    const handleDeletePrerequisite = (prerequisiteId, prerequisiteName) => {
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
                    `/admin/course-prerequisites/${prerequisiteId}`,
                    { _method: "delete" },
                    {
                        onSuccess: () => {
                            Swal.fire(
                                "Terhapus!",
                                "Data berhasil dihapus.",
                                "success"
                            );
                            loadPrerequisites();
                        },
                        onError: () => {
                            Swal.fire("Gagal!", "Data gagal dihapus.", "error");
                        },
                    }
                );
            }
        });
    };

    const closeModal = () => {
        setIsModalOpen(false);
        // Reset akan dilakukan oleh useEffect
    };

    const handleCourseChange = (selected) => {
        const course = courses?.find((c) => c.id === selected?.value) || null;
        setSelectedCourse?.(course);
        setSelectedPrerequisite("");
        setCourseSearch("");
    };

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={closeModal}
            title="Set Prasyarat Mata Kuliah"
            modalStyle="max-w-4xl"
        >
            <div className="space-y-6">
                {/* Pilih Matakuliah */}
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        Pilih Matakuliah
                    </h4>
                    <div className="space-y-3">
                        {/* Search Input */}
                        <div>
                            <input
                                type="text"
                                placeholder="Cari mata kuliah berdasarkan kode atau nama..."
                                value={courseSearch}
                                onChange={(e) =>
                                    setCourseSearch(e.target.value)
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>

                        {/* Course Selector */}
                        <div>
                            <SelectField
                                id="course_selector"
                                name="course_selector"
                                value={selectedCourse?.id || ""}
                                onChange={handleCourseChange}
                                options={[
                                    { value: "", label: "Pilih Matakuliah..." },
                                    ...(courseSearch
                                        ? filteredCourses
                                        : courses || []
                                    ).map((c) => ({
                                        value: c.id,
                                        label: `${c.kode} - ${c.nama} (${c.sks} SKS)`,
                                    })),
                                ]}
                                placeholder="Pilih matakuliah yang akan diatur prasyaratnya..."
                            />
                        </div>
                    </div>
                </div>

                {/* Info Matakuliah yang Dipilih */}
                {selectedCourse && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-3">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            <h4 className="font-semibold text-blue-800">
                                Matakuliah Terpilih
                            </h4>
                        </div>
                        <div className="grid md:grid-cols-3 gap-3 text-sm">
                            <div className="text-blue-700">
                                <span className="font-medium">Kode:</span>
                                <br />
                                <span className="text-lg font-semibold">
                                    {selectedCourse.kode}
                                </span>
                            </div>
                            <div className="text-blue-700">
                                <span className="font-medium">Nama:</span>
                                <br />
                                <span>{selectedCourse.nama}</span>
                            </div>
                            <div className="text-blue-700">
                                <span className="font-medium">SKS:</span>
                                <br />
                                <span className="text-lg font-semibold">
                                    {selectedCourse.sks}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Form Tambah Prasyarat */}
                {selectedCourse && (
                    <div className="border border-gray-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-800 mb-3">
                            Tambah Prasyarat Baru
                        </h4>
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <SelectField
                                    id="prerequisite"
                                    name="prerequisite"
                                    value={selectedPrerequisite}
                                    onChange={(selected) =>
                                        setSelectedPrerequisite(
                                            selected?.value || ""
                                        )
                                    }
                                    options={[
                                        {
                                            value: "",
                                            label: "Pilih Matakuliah Prasyarat...",
                                        },
                                        ...availablePrerequisiteCourses.map(
                                            (course) => ({
                                                value: course.id,
                                                label: `${course.kode} - ${course.nama} (${course.sks} SKS)`,
                                            })
                                        ),
                                    ]}
                                    placeholder="Pilih mata kuliah yang menjadi prasyarat..."
                                />
                            </div>
                            <button
                                type="button"
                                onClick={handleAddPrerequisite}
                                disabled={
                                    !selectedCourse ||
                                    !selectedPrerequisite ||
                                    isAddingPrerequisite
                                }
                                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                {isAddingPrerequisite
                                    ? "Menambah..."
                                    : "Tambah"}
                            </button>
                        </div>

                        {availablePrerequisiteCourses.length === 0 &&
                            selectedCourse && (
                                <p className="text-sm text-yellow-600 mt-2">
                                    Tidak ada mata kuliah yang tersedia sebagai
                                    prasyarat (semua mata kuliah sudah menjadi
                                    prasyarat atau tidak eligible)
                                </p>
                            )}
                    </div>
                )}

                {/* Daftar Prasyarat */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-3">
                        Daftar Prasyarat
                        {selectedCourse && (
                            <span className="text-sm font-normal text-gray-600 ml-2">
                                untuk {selectedCourse.kode} -{" "}
                                {selectedCourse.nama}
                            </span>
                        )}
                    </h4>

                    {!selectedCourse ? (
                        <div className="text-center py-8 text-gray-500">
                            <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                            <p className="font-medium">
                                Pilih matakuliah terlebih dahulu
                            </p>
                            <p className="text-sm">
                                Gunakan form di atas untuk memilih mata kuliah
                                yang akan diatur prasyaratnya
                            </p>
                        </div>
                    ) : isLoading ? (
                        <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-3"></div>
                            <p className="text-gray-500">
                                Memuat data prasyarat...
                            </p>
                        </div>
                    ) : prerequisites.length === 0 ? (
                        <div className="text-center py-8 text-gray-500">
                            <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                            <p className="font-medium">Belum ada prasyarat</p>
                            <p className="text-sm">
                                Mata kuliah{" "}
                                <strong>{selectedCourse.kode}</strong> belum
                                memiliki prasyarat. Gunakan form di atas untuk
                                menambahkan prasyarat.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {prerequisites.map((prerequisite, index) => (
                                <div
                                    key={prerequisite.id}
                                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                                                #{index + 1}
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-800">
                                                    {
                                                        prerequisite
                                                            .prerequisite_course
                                                            .kode
                                                    }{" "}
                                                    -{" "}
                                                    {
                                                        prerequisite
                                                            .prerequisite_course
                                                            .nama
                                                    }
                                                </div>
                                                <div className="text-sm text-gray-600">
                                                    {
                                                        prerequisite
                                                            .prerequisite_course
                                                            .sks
                                                    }{" "}
                                                    SKS
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() =>
                                            handleDeletePrerequisite(
                                                prerequisite.id,
                                                `${prerequisite.prerequisite_course.kode} - ${prerequisite.prerequisite_course.nama}`
                                            )
                                        }
                                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors ml-3"
                                        title="Hapus Prasyarat"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Helper */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <div className="text-sm text-yellow-800">
                            <p className="font-medium mb-2">Catatan Penting:</p>
                            <ul className="space-y-1 list-disc list-inside">
                                <li>
                                    Prasyarat adalah mata kuliah yang harus
                                    diselesaikan terlebih dahulu sebelum dapat
                                    mengambil mata kuliah ini
                                </li>
                                <li>
                                    Satu mata kuliah tidak dapat menjadi
                                    prasyarat untuk dirinya sendiri
                                </li>
                                <li>
                                    Sistem akan mencegah circular dependency (A
                                    → B → A)
                                </li>
                                <li>
                                    Mata kuliah yang sudah menjadi prasyarat
                                    tidak akan muncul dalam pilihan
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default SetPrasyarat;
