import { useState } from "react";
import { Download } from "lucide-react";
import dayjs from "dayjs";

const FileAkademik = ({ academicFiles }) => {
    const [search, setSearch] = useState("");
    const filteredFiles = academicFiles.filter((file) =>
        file.name.toLowerCase().includes(search.toLowerCase())
    );
    return (
        <div className="h-fit py-8 px-2">
            <div className="container mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h2 className="text-2xl font-bold text-primary mb-2 sm:mb-0">
                        File Akademik
                    </h2>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="Cari File"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full sm:w-64 px-3 py-2 rounded-lg border border-primary focus:outline-none focus:ring-2 focus:ring-primary bg-white text-gray-700 text-sm"
                        />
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
                                <div className="col-span-6 flex items-center gap-2 min-w-0 text-center">
                                    <span className="text-xl sm:text-2xl">
                                        📄
                                    </span>
                                    <span className="text-gray-800 font-medium truncate text-center">
                                        {file.name}
                                    </span>
                                </div>
                                <div className="col-span-2 text-center text-gray-700 uppercase">
                                    {file.file_path.split(".").pop()}
                                </div>
                                <div className="col-span-3 text-center">
                                    <div className="text-gray-800 font-medium">
                                        {dayjs(file.created_at).format(
                                            "DD MMMM YYYY"
                                        )}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        oleh Admin SI
                                    </div>
                                </div>
                                <div className="col-span-1 flex justify-center">
                                    <button
                                        className="p-2 rounded-full hover:bg-primary/20 transition cursor-pointer"
                                        title="Unduh"
                                        onClick={() => {
                                            window.open(
                                                `/storage/${file.file_path}`,
                                                "_blank"
                                            );
                                        }}
                                    >
                                        <Download className="w-5 h-5 text-primary" />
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
        </div>
    );
};

export default FileAkademik;
