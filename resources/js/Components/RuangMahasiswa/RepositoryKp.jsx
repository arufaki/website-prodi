import { useState } from "react";
import { Download, Eye, X } from "lucide-react";
import dayjs from "dayjs";
import { router, usePage } from "@inertiajs/react";

const RepositoryKp = ({ repositoryPractices }) => {
    const [search, setSearch] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const filteredFiles = repositoryPractices.filter((file) =>
        file.name.toLowerCase().includes(search.toLowerCase())
    );

    const { props } = usePage();
    const user = props.auth?.user;

    const openPdfModal = (file) => {
        setSelectedFile(file);
        setIsModalOpen(true);
    };

    const closePdfModal = () => {
        setSelectedFile(null);
        setIsModalOpen(false);
    };

    // Fungsi untuk mencegah context menu, copy, paste, dll
    const preventActions = (e) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
    };

    const handleSubmitKp = () => {
        if (user) {
            router.visit("/user/repository-practice");
        } else {
            router.visit(`/login?redirect=/user/repository-practice`);
        }
    };

    return (
        <div className="h-fit py-8 px-2">
            <div className="container mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h2 className="text-2xl font-bold text-primary mb-2 sm:mb-0">
                        Repository Kerja Praktek
                    </h2>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <button
                            className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 shadow-md hover:shadow-lg text-sm cursor-pointer"
                            title="Submit Dokumen KP Kamu Sekarang"
                            onClick={handleSubmitKp}
                        >
                            📄 Submit Dokumen KP
                        </button>
                    </div>
                </div>

                <div className="bg-primary/10 rounded-lg p-2 overflow-x-auto">
                    <div className="min-w-[600px] text-sm">
                        <div className="grid grid-cols-12 gap-2 border-b border-primary/30 pb-2 mb-2">
                            <div className="col-span-6 text-primary font-semibold text-center">
                                NAMA FILE
                            </div>
                            <div className="col-span-2 text-primary font-semibold text-center">
                                JENIS
                            </div>
                            <div className="col-span-3 text-primary font-semibold text-center">
                                PERUBAHAN TERAKHIR
                            </div>
                            <div className="col-span-1 text-primary font-semibold text-center"></div>
                        </div>
                        {filteredFiles.map((file, idx) => (
                            <div
                                key={idx}
                                className="grid grid-cols-12 gap-2 items-center py-2 border-b border-gray-200 last:border-b-0 hover:bg-primary/5 transition"
                            >
                                <div className="col-span-6 flex items-center gap-2 min-w-0">
                                    <span className="text-xl sm:text-2xl">
                                        📄
                                    </span>
                                    <span className="text-gray-800 font-medium truncate">
                                        {file.name ? "KP.pdf" : "KP.pdf"}
                                    </span>
                                </div>
                                <div className="col-span-2 text-center text-gray-700">
                                    {file.type}
                                </div>
                                <div className="col-span-3 text-center">
                                    <div className="text-gray-800 font-medium">
                                        {dayjs(file.created_at).format(
                                            "DD MMMM YYYY"
                                        )}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        oleh {file.user.name}
                                    </div>
                                </div>
                                <div className="col-span-1 flex justify-center">
                                    <button
                                        className="p-2 rounded-full hover:bg-primary/20 transition"
                                        title="Lihat PDF"
                                        onClick={() => openPdfModal(file)}
                                    >
                                        <Eye className="w-5 h-5 text-primary" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {filteredFiles.length === 0 && (
                            <div className="text-center text-gray-400 py-8">
                                File tidak ditemukan.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal PDF Viewer dengan Proteksi */}
            {isModalOpen && selectedFile && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg w-full h-full max-w-6xl max-h-[90vh] m-4 overflow-hidden flex flex-col">
                        {/* Header Modal */}
                        <div className="flex justify-between items-center p-4 border-b bg-primary text-white">
                            <h3 className="text-lg font-semibold">
                                Dokumen KP - {selectedFile.user.name}
                            </h3>
                            <button
                                onClick={closePdfModal}
                                className="p-1 hover:bg-white/20 rounded-full transition"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content Area dengan Proteksi */}
                        <div
                            className="flex-1 relative"
                            onContextMenu={preventActions}
                            onSelectStart={preventActions}
                            onDragStart={preventActions}
                            onCopy={preventActions}
                            onPaste={preventActions}
                            onCut={preventActions}
                            style={{
                                userSelect: "none",
                                WebkitUserSelect: "none",
                                MozUserSelect: "none",
                                msUserSelect: "none",
                            }}
                        >
                            {/* Overlay untuk mencegah interaksi */}
                            <div
                                className="absolute inset-0 z-10 pointer-events-none"
                                style={{
                                    background: "transparent",
                                    userSelect: "none",
                                }}
                            ></div>

                            {/* PDF Viewer */}
                            <iframe
                                src={`/storage/${selectedFile.file_path}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&messages=0&scrollbar=0`}
                                className="w-full h-full border-0"
                                title="PDF Viewer"
                                style={{
                                    pointerEvents: "auto",
                                    userSelect: "none",
                                }}
                                onLoad={(e) => {
                                    // Tambahan proteksi pada iframe
                                    try {
                                        const iframe = e.target;
                                        iframe.oncontextmenu = preventActions;
                                        iframe.onselectstart = preventActions;
                                        iframe.ondragstart = preventActions;
                                    } catch (error) {
                                        // Ignore cross-origin errors
                                    }
                                }}
                            />
                        </div>

                        {/* Footer dengan Watermark */}
                        <div className="p-2 bg-gray-100 text-center text-xs text-gray-500">
                            🔒 Dokumen ini dilindungi - Dilarang menyalin atau
                            mengunduh
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RepositoryKp;
