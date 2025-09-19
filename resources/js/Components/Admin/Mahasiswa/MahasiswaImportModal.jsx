import Modal from "../../Elements/Modal";
import { useForm } from "@inertiajs/react";

const MahasiswaImportModal = ({ isOpen, onClose }) => {
    const importForm = useForm({ file: null });

    const handleImportFileChange = (e) => {
        const file = e.target.files[0] || null;
        importForm.setData("file", file);
    };

    const submitImport = (e) => {
        e.preventDefault();
        importForm.post("/admin/mahasiswa/import", {
            forceFormData: true,
            onSuccess: () => {
                onClose?.();
                importForm.reset();
            },
        });
    };

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            title="Import Data Mahasiswa"
            modalStyle="max-w-lg h-fit flex flex-col justify-center items-center mx-auto my-auto"
        >
            <form onSubmit={submitImport} className="space-y-4 w-full">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-medium text-green-800 mb-2">
                        📥 Unggah File Excel
                    </h4>
                    <p className="text-sm text-green-700">
                        Gunakan file dengan header:{" "}
                        <b>nim, nama, tahun_masuk</b>. Format yang didukung:
                        .xlsx, .xls, .csv.
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pilih File
                    </label>
                    <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleImportFileChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm ${
                            importForm.errors.file
                                ? "border-red-500"
                                : "border-gray-300"
                        }`}
                    />
                    {importForm.errors.file && (
                        <p className="text-red-500 text-sm mt-1">
                            {importForm.errors.file}
                        </p>
                    )}
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => {
                            onClose?.();
                            importForm.reset();
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        disabled={
                            !importForm.data.file || importForm.processing
                        }
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                            !importForm.data.file || importForm.processing
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-green-600 text-white hover:bg-green-700"
                        }`}
                    >
                        {importForm.processing ? "Mengimpor..." : "Import"}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default MahasiswaImportModal;
