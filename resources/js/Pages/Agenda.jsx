import { useState } from "react";
import Modal from "../Components/Elements/Modal";
import { Head } from "@inertiajs/react";

const statusBadge = (status) => {
    let color = "bg-gray-200 text-gray-700";
    let text = status;
    if (status === "akan_datang") {
        color = "bg-yellow-100 text-yellow-800 border border-yellow-300";
        text = "Akan Datang";
    } else if (status === "sedang_berlangsung") {
        color = "bg-green-100 text-green-800 border border-green-300";
        text = "Sedang Berlangsung";
    } else if (status === "selesai") {
        color = "bg-gray-300 text-gray-800 border border-gray-400";
        text = "Selesai";
    }
    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${color}`}
        >
            {text}
        </span>
    );
};

const AGENDA_PER_PAGE = 6;

const Agenda = ({ agendas }) => {
    const data = agendas && agendas.length > 0 ? agendas : [];
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedAgenda, setSelectedAgenda] = useState(null);
    const [page, setPage] = useState(1);

    // Pagination logic
    const totalPage = Math.ceil(data.length / AGENDA_PER_PAGE);
    const paginatedData = data.slice(
        (page - 1) * AGENDA_PER_PAGE,
        page * AGENDA_PER_PAGE
    );

    // Format tanggal ke "01 Juni 2025 08:00" jika valid
    const formatDateTime = (dateStr) => {
        const d = new Date(dateStr);
        if (isNaN(d)) return dateStr;
        return (
            d.toLocaleDateString("id-ID", {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }) +
            " " +
            d.toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
            })
        );
    };

    const handleCardClick = (agenda) => {
        setSelectedAgenda(agenda);
        setModalOpen(true);
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPage) setPage(newPage);
    };

    return (
        <>
            <Head title="Agenda" />
            <div className="min-h-screen bg-[#f7f9fb] py-10 px-2 md:px-0">
                <div className="container mx-auto">
                    <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
                        Agenda{" "}
                        <span className="text-blue-600">
                            Prodi Sistem Informasi
                        </span>
                    </h1>
                    <p className="text-center text-gray-500 mb-8">
                        Lihat dan ikuti berbagai agenda menarik di lingkungan
                        Prodi Sistem Informasi UMRI.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {paginatedData.length === 0 && (
                            <div className="col-span-2 text-center text-gray-400">
                                Belum ada agenda.
                            </div>
                        )}
                        {paginatedData.map((agenda) => (
                            <div
                                key={agenda.id}
                                className="bg-white rounded-2xl shadow p-6 flex flex-col gap-3 border border-gray-100 hover:shadow-lg transition-shadow duration-200 cursor-pointer"
                                onClick={() => handleCardClick(agenda)}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-semibold">
                                        {agenda.kategori || "Agenda"}
                                    </span>
                                    <div className="flex -space-x-2 ml-auto">
                                        {agenda.pembicara?.map((p, idx) => (
                                            <img
                                                key={idx}
                                                src={p.avatar}
                                                alt={p.nama}
                                                className="w-7 h-7 rounded-full border-2 border-white shadow"
                                                title={p.nama}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg text-gray-800 mb-1">
                                    {agenda.judul}
                                </h3>
                                <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                                    {agenda.deskripsi}
                                </p>
                                <div className="flex flex-col gap-1 text-sm text-gray-600 mt-auto">
                                    <div>
                                        <span className="font-semibold">
                                            Lokasi:
                                        </span>{" "}
                                        {agenda.lokasi}
                                    </div>
                                    <div>
                                        <span className="font-semibold">
                                            Status:
                                        </span>{" "}
                                        {statusBadge(agenda.status)}
                                    </div>
                                    <div>
                                        <span className="font-semibold">
                                            Tanggal Mulai:
                                        </span>{" "}
                                        {formatDateTime(agenda.tanggal_mulai)}
                                    </div>
                                    <div>
                                        <span className="font-semibold">
                                            Tanggal Selesai:
                                        </span>{" "}
                                        {formatDateTime(agenda.tanggal_selesai)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Pagination */}
                    {totalPage > 1 && (
                        <div className="flex justify-center items-center gap-2 mt-8">
                            <button
                                onClick={() => handlePageChange(page - 1)}
                                disabled={page === 1}
                                className={`px-3 py-1 rounded border ${
                                    page === 1
                                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                        : "bg-white text-blue-700 hover:bg-blue-50"
                                }`}
                            >
                                Sebelumnya
                            </button>
                            {Array.from({ length: totalPage }, (_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => handlePageChange(i + 1)}
                                    className={`px-3 py-1 rounded border font-semibold ${
                                        page === i + 1
                                            ? "bg-blue-600 text-white border-blue-600"
                                            : "bg-white text-blue-700 border-blue-300 hover:bg-blue-50"
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            <button
                                onClick={() => handlePageChange(page + 1)}
                                disabled={page === totalPage}
                                className={`px-3 py-1 rounded border ${
                                    page === totalPage
                                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                        : "bg-white text-blue-700 hover:bg-blue-50"
                                }`}
                            >
                                Selanjutnya
                            </button>
                        </div>
                    )}
                </div>
                <Modal
                    isModalOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    modalStyle="max-w-xl h-fit"
                >
                    {selectedAgenda && (
                        <div className="p-2">
                            <h2 className="text-2xl font-bold mb-2 text-blue-700">
                                {selectedAgenda.judul}
                            </h2>
                            <div className="mb-2 text-gray-600">
                                <span className="font-semibold">Lokasi:</span>{" "}
                                {selectedAgenda.lokasi}
                                <br />
                                <span className="font-semibold">
                                    Status:
                                </span>{" "}
                                {statusBadge(selectedAgenda.status)}
                                <br />
                                <span className="font-semibold">
                                    Tanggal Mulai:
                                </span>{" "}
                                {formatDateTime(selectedAgenda.tanggal_mulai)}
                                <br />
                                <span className="font-semibold">
                                    Tanggal Selesai:
                                </span>{" "}
                                {formatDateTime(selectedAgenda.tanggal_selesai)}
                            </div>
                            <div className="mb-2">
                                <span className="font-semibold">
                                    Deskripsi:
                                </span>
                                <div className="text-gray-700 mt-1">
                                    {selectedAgenda.deskripsi}
                                </div>
                            </div>
                            {selectedAgenda.pembicara &&
                                selectedAgenda.pembicara.length > 0 && (
                                    <div className="mt-4">
                                        <span className="font-semibold">
                                            Pembicara:
                                        </span>
                                        <div className="flex gap-2 mt-1 flex-wrap">
                                            {selectedAgenda.pembicara.map(
                                                (p, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="flex items-center gap-2 bg-blue-50 px-2 py-1 rounded-lg"
                                                    >
                                                        <img
                                                            src={p.avatar}
                                                            alt={p.nama}
                                                            className="w-7 h-7 rounded-full border-2 border-white shadow"
                                                        />
                                                        <span className="text-sm text-blue-900">
                                                            {p.nama}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}
                        </div>
                    )}
                </Modal>
            </div>
        </>
    );
};

export default Agenda;
