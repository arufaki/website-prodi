import Modal from "../../Elements/Modal";
import { useState, useMemo } from "react";
import { Download } from "react-feather";

const MahasiswaExportModal = ({
    isOpen,
    onClose,
    mahasiswas,
    tahunMasukOptions,
    statusOptions,
}) => {
    const [filters, setFilters] = useState({
        tahun_masuk: "",
        status: "",
        search: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

    const resetFilters = () => {
        setFilters({ tahun_masuk: "", status: "", search: "" });
    };

    const filteredCount = useMemo(() => {
        return mahasiswas.filter((m) => {
            const matchSearch =
                !filters.search ||
                m.nim.toLowerCase().includes(filters.search.toLowerCase()) ||
                m.nama.toLowerCase().includes(filters.search.toLowerCase());

            const matchTahun =
                !filters.tahun_masuk ||
                String(m.tahun_masuk) === String(filters.tahun_masuk);
            const matchStatus = !filters.status || m.status === filters.status;

            return matchSearch && matchTahun && matchStatus;
        }).length;
    }, [mahasiswas, filters]);

    const executeExport = () => {
        const params = new URLSearchParams();
        Object.keys(filters).forEach((key) => {
            if (filters[key]) params.append(key, filters[key]);
        });
        const exportUrl = `/admin/mahasiswa/export?${params.toString()}`;
        window.location.href = exportUrl;
        setTimeout(() => {
            onClose?.();
            resetFilters();
        }, 1200);
    };

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            title="Export Data Mahasiswa"
            modalStyle="max-w-lg h-fit flex flex-col justify-center items-center mx-auto my-auto"
        >
            <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">
                        📊 Pengaturan Export
                    </h4>
                    <p className="text-sm text-blue-600">
                        Pilih filter untuk mengexport data mahasiswa sesuai
                        kebutuhan. File akan didownload dalam format Excel
                        (.xlsx).
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cari Mahasiswa (Opsional)
                    </label>
                    <input
                        type="text"
                        name="search"
                        value={filters.search}
                        onChange={handleChange}
                        placeholder="Cari berdasarkan NIM atau Nama..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Filter Tahun Masuk (Opsional)
                    </label>
                    <select
                        name="tahun_masuk"
                        value={filters.tahun_masuk}
                        onChange={handleChange}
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

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Filter Status (Opsional)
                    </label>
                    <select
                        name="status"
                        value={filters.status}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                    >
                        {statusOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-700">
                        <span className="font-medium">
                            Data yang akan diexport:
                        </span>{" "}
                        {filteredCount} mahasiswa
                    </p>
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        onClick={resetFilters}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                        Reset Filter
                    </button>
                    <button
                        onClick={executeExport}
                        disabled={filteredCount === 0}
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                            filteredCount === 0
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                    >
                        <div className="flex items-center justify-center gap-2">
                            <Download size={16} />
                            Export Excel
                        </div>
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default MahasiswaExportModal;
