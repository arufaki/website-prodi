import { Head } from "@inertiajs/react";
import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import { Download, Upload, Search, Filter, X } from "react-feather";
import { useState } from "react";
import useCrud from "../../hooks/useCrud";
import MahasiswaTable from "../../Components/Admin/Mahasiswa/MahasiswaTable";
import MahasiswaExportModal from "../../Components/Admin/Mahasiswa/MahasiswaExportModal";
import MahasiswaImportModal from "../../Components/Admin/Mahasiswa/MahasiswaImportModal";

const Mahasiswa = ({ mahasiswas, auth }) => {
    // State untuk search dan filter frontend
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedTahun, setSelectedTahun] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [showFilters, setShowFilters] = useState(false);

    // State untuk modal export & import
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);

    // useCrud hook untuk handle CRUD operations
    const {
        isModalOpen,
        setIsModalOpen,
        isEditMode,
        isProcessing,
        formData,
        errors,
        handleChange,
        handleSubmit,
        handleEdit,
        handleDelete,
    } = useCrud({
        nim: "",
        nama: "",
        tahun_masuk: "",
        status: "aktif",
    });

    // Status options untuk dropdown
    const statusOptions = [
        { value: "", label: "Semua Status" },
        { value: "aktif", label: "Aktif" },
        { value: "lulus", label: "Lulus" },
        { value: "do", label: "Drop Out" },
        { value: "dikeluarkan", label: "Dikeluarkan" },
    ];

    // Status options untuk form
    const statusFormOptions = [
        { value: "aktif", label: "Aktif" },
        { value: "lulus", label: "Lulus" },
        { value: "do", label: "Drop Out" },
        { value: "dikeluarkan", label: "Dikeluarkan" },
    ];

    // Get unique tahun masuk dari data mahasiswa
    const tahunMasukOptions = [
        ...new Set(mahasiswas.map((m) => m.tahun_masuk)),
    ].sort((a, b) => b - a);

    // Filter data mahasiswa berdasarkan search dan filter
    const filteredMahasiswa = mahasiswas.filter((mahasiswa) => {
        const searchLower = searchTerm.toLowerCase();
        const matchSearch =
            searchTerm === "" ||
            mahasiswa.nim.toLowerCase().includes(searchLower) ||
            mahasiswa.nama.toLowerCase().includes(searchLower);

        const matchTahun =
            selectedTahun === "" ||
            mahasiswa.tahun_masuk.toString() === selectedTahun;

        const matchStatus =
            selectedStatus === "" || mahasiswa.status === selectedStatus;

        return matchSearch && matchTahun && matchStatus;
    });

    // Function untuk reset filter
    const handleReset = () => {
        setSearchTerm("");
        setSelectedTahun("");
        setSelectedStatus("");
    };

    // Check if any filter is active
    const hasActiveFilters = searchTerm || selectedTahun || selectedStatus;

    // Fungsi untuk mendapatkan warna badge status
    const getStatusBadge = (status) => {
        const statusConfig = {
            aktif: "bg-green-100 text-green-800 border-green-200",
            lulus: "bg-blue-100 text-blue-800 border-blue-200",
            do: "bg-yellow-100 text-yellow-800 border-yellow-200",
            dikeluarkan: "bg-red-100 text-red-800 border-red-200",
        };

        const statusLabel = {
            aktif: "Aktif",
            lulus: "Lulus",
            do: "Drop Out",
            dikeluarkan: "Dikeluarkan",
        };

        return {
            className:
                statusConfig[status] ||
                "bg-gray-100 text-gray-800 border-gray-200",
            label: statusLabel[status] || status,
        };
    };

    const handleImport = () => setIsImportModalOpen(true);

    // Fungsi untuk membuka modal export
    const handleExport = () => {
        setIsExportModalOpen(true);
    };

    // Export modal logic dipindahkan ke komponen MahasiswaExportModal

    return (
        <>
            <Head title="Data Mahasiswa" />

            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold">Data Mahasiswa</h1>

                    {/* Button Tambah, Import & Export */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 cursor-pointer focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-colors duration-200 ${
                                !auth.permissions.includes("add mahasiswa")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={
                                !auth.permissions.includes("add mahasiswa")
                            }
                        >
                            Tambah Mahasiswa
                        </button>
                        <button
                            onClick={handleImport}
                            className={`flex items-center gap-2 text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-4 py-2.5 transition-colors duration-200 ${
                                !auth.permissions.includes("import mahasiswa")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={
                                !auth.permissions.includes("import mahasiswa")
                            }
                        >
                            <Upload size={16} />
                            Import
                        </button>
                        <button
                            onClick={handleExport}
                            className={`flex items-center gap-2 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2.5 transition-colors duration-200 ${
                                !auth.permissions.includes("export mahasiswa")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            disabled={
                                !auth.permissions.includes("export mahasiswa")
                            }
                        >
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                </div>

                {/* Search dan Filter Section */}
                <div className="mb-6 space-y-4">
                    {/* Search Bar */}
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex-1 relative">
                            <div className="relative">
                                <Search
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    placeholder="Cari berdasarkan NIM atau Nama..."
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex gap-2 items-center">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition-colors duration-200 ${
                                    hasActiveFilters
                                        ? "bg-blue-50 border-blue-300 text-blue-700"
                                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                                }`}
                            >
                                <Filter size={16} />
                                Filter
                                {hasActiveFilters && (
                                    <span className="bg-blue-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                                        {
                                            [
                                                searchTerm,
                                                selectedTahun,
                                                selectedStatus,
                                            ].filter(Boolean).length
                                        }
                                    </span>
                                )}
                            </button>

                            {hasActiveFilters && (
                                <button
                                    onClick={handleReset}
                                    className="px-4 py-2.5 bg-gray-500 text-white rounded-lg hover:bg-gray-600 focus:ring-4 focus:ring-gray-300 text-sm font-medium transition-colors duration-200"
                                    title="Reset Filter"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Filter Dropdown */}
                    {showFilters && (
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Filter Tahun Masuk */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tahun Masuk
                                    </label>
                                    <select
                                        value={selectedTahun}
                                        onChange={(e) =>
                                            setSelectedTahun(e.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                    >
                                        <option value="">Semua Tahun</option>
                                        {tahunMasukOptions.map((tahun) => (
                                            <option key={tahun} value={tahun}>
                                                {tahun}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filter Status */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select
                                        value={selectedStatus}
                                        onChange={(e) =>
                                            setSelectedStatus(e.target.value)
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                    >
                                        {statusOptions.map((option) => (
                                            <option
                                                key={option.value}
                                                value={option.value}
                                            >
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Active Filters Display */}
                    {hasActiveFilters && (
                        <div className="flex flex-wrap gap-2">
                            <span className="text-sm text-gray-600">
                                Filter aktif:
                            </span>
                            {searchTerm && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                    <Search size={12} />"{searchTerm}"
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="ml-1 hover:text-blue-600"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            )}
                            {selectedTahun && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                                    Tahun: {selectedTahun}
                                    <button
                                        onClick={() => setSelectedTahun("")}
                                        className="ml-1 hover:text-green-600"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            )}
                            {selectedStatus && (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                                    Status:{" "}
                                    {
                                        statusOptions.find(
                                            (s) => s.value === selectedStatus
                                        )?.label
                                    }
                                    <button
                                        onClick={() => setSelectedStatus("")}
                                        className="ml-1 hover:text-purple-600"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            )}
                        </div>
                    )}
                </div>

                <MahasiswaTable
                    data={filteredMahasiswa}
                    auth={auth}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    getStatusBadge={getStatusBadge}
                />

                {/* Form Modal untuk Tambah/Edit Mahasiswa */}
                <FormModal
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={(e) => handleSubmit(e, "/admin/mahasiswa/")}
                    title={isEditMode ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    disabled={isProcessing}
                    modalStyle="max-w-3xl h-fit"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            type="text"
                            id="nim"
                            name="nim"
                            value={formData.nim}
                            onChange={handleChange}
                            error={errors.nim}
                            placeholder="Masukkan NIM (contoh: 220402001)"
                            label="NIM"
                        />
                        <InputField
                            type="text"
                            id="nama"
                            name="nama"
                            value={formData.nama}
                            onChange={handleChange}
                            error={errors.nama}
                            placeholder="Masukkan Nama Lengkap"
                            label="Nama Mahasiswa"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            type="number"
                            id="tahun_masuk"
                            name="tahun_masuk"
                            value={formData.tahun_masuk}
                            onChange={handleChange}
                            error={errors.tahun_masuk}
                            placeholder="Masukkan Tahun Masuk (contoh: 2024)"
                            label="Tahun Masuk"
                            min="2000"
                            max={new Date().getFullYear() + 5}
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm ${
                                    errors.status
                                        ? "border-red-500"
                                        : "border-gray-300"
                                }`}
                            >
                                {statusFormOptions.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                            {errors.status && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.status}
                                </p>
                            )}
                        </div>
                    </div>
                </FormModal>

                <MahasiswaExportModal
                    isOpen={isExportModalOpen}
                    onClose={() => setIsExportModalOpen(false)}
                    mahasiswas={mahasiswas}
                    tahunMasukOptions={tahunMasukOptions}
                    statusOptions={statusOptions}
                />

                <MahasiswaImportModal
                    isOpen={isImportModalOpen}
                    onClose={() => setIsImportModalOpen(false)}
                />
            </div>
        </>
    );
};

export default Mahasiswa;
