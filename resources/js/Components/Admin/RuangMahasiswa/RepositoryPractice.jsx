import { useState } from "react";
import Pagination from "../../Elements/Pagination";
import TableDataCount from "../../Elements/TableDataCount";
import {
    ChevronDownIcon,
    ChevronUpIcon,
    Edit2Icon,
    Eye,
    Trash2Icon,
} from "lucide-react";
import Modal from "../../Elements/Modal";
import dayjs from "dayjs";
import "dayjs/locale/id";
import { router } from "@inertiajs/react";
import Swal from "sweetalert2";
import useCrud from "../../../hooks/useCrud";

dayjs.locale("id");

const RepositoryPractice = ({ acceptedRepository, pendingRequests, auth }) => {
    const [open, setOpen] = useState(false);
    const [viewData, setViewData] = useState(null);
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isDeclineModalOpen, setIsDeclineModalOpen] = useState(false);
    const [declineNote, setDeclineNote] = useState("");

    const { handleDelete } = useCrud();

    const handleView = (file) => {
        setViewData(file);
    };
    const handleCloseView = () => {
        setViewData(null);
    };

    const handleOpenRequestModal = () => {
        setIsRequestModalOpen(true);
    };

    const handleCloseRequestModal = () => {
        setIsRequestModalOpen(false);
        setSelectedFile(null);
    };

    const handlePreviewFile = (file) => {
        setSelectedFile(file);
    };

    const formatDateTime = (date) => {
        return dayjs(date).format("DD MMMM YYYY - HH:mm") + " WIB";
    };

    const handleDecline = (id) => {
        if (!declineNote.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Catatan Admin harus diisi!",
            });
            return;
        }

        router.post(
            `/admin/repository-practice/decline/${id}`,
            {
                admin_notes: declineNote,
            },
            {
                onSuccess: () => {
                    setIsDeclineModalOpen(false);
                    setDeclineNote("");
                    setSelectedFile(null);
                    Swal.fire({
                        icon: "success",
                        title: "Repository berhasil ditolak",
                    });
                },
                onError: (errors) => {
                    Swal.fire({
                        icon: "error",
                        title: "Gagal menolak repository",
                        text: errors.message,
                    });
                },
            }
        );
    };

    const handleAccept = (id) => {
        Swal.fire({
            title: "Terima Repository?",
            text: "Repository yang diterima akan ditampilkan di tabel repository",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Ya, Terima",
            cancelButtonText: "Batal",
            reverseButtons: true,
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(
                    `/admin/repository-practice/accept/${id}`,
                    {},
                    {
                        onSuccess: () => {
                            setSelectedFile(null);
                            Swal.fire({
                                icon: "success",
                                title: "Repository berhasil diterima",
                            });
                        },
                        onError: (errors) => {
                            Swal.fire({
                                icon: "error",
                                title: "Gagal menerima repository",
                                text: errors.message,
                            });
                        },
                    }
                );
            }
        });
    };

    return (
        <div className="mt-6">
            {/* Header Collapsible */}
            <div
                className="flex items-center justify-between shadow-lg border border-gray-100 rounded-xl px-6 py-3 cursor-pointer select-none"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className="text-xl font-bold">Repository Praktikum</span>
                {open ? (
                    <ChevronUpIcon size={32} />
                ) : (
                    <ChevronDownIcon size={32} />
                )}
            </div>

            {/* Panel Content */}
            {open && (
                <div className="p-6 rounded-xl shadow-lg border border-gray-100 mt-2">
                    <div className="flex items-center justify-end">
                        <div className="relative">
                            <button
                                onClick={handleOpenRequestModal}
                                className="text-white bg-green-600 hover:bg-green-700 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-5 mt-3 cursor-pointer"
                            >
                                Request Repository
                            </button>
                            {pendingRequests && pendingRequests.length > 0 && (
                                <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                                    {pendingRequests.length}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="relative overflow-x-auto sm:rounded-lg">
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th className="px-6 py-3">
                                        Nama Repository
                                    </th>
                                    <th className="px-6 py-3">File</th>
                                    <th className="px-6 py-3">Jenis File</th>
                                    <th className="px-6 py-3">
                                        Tanggal Upload
                                    </th>
                                    <th className="px-6 py-3">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {acceptedRepository &&
                                acceptedRepository.data &&
                                acceptedRepository.data.length > 0 ? (
                                    acceptedRepository.data.map((file) => (
                                        <tr
                                            key={file.id}
                                            className="bg-white text-center border-b border-gray-100"
                                        >
                                            <td className="px-6 py-4">
                                                {file.name}
                                            </td>
                                            <td className="px-6 py-4 truncate max-w-xs">
                                                {file.deskripsi}
                                            </td>
                                            <td className="px-6 py-4">
                                                <a
                                                    href={`/storage/${file.file_path}`}
                                                    target="_blank"
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Lihat File
                                                </a>
                                            </td>
                                            <td className="px-6 py-4">
                                                {formatDateTime(
                                                    file.created_at
                                                )}
                                            </td>
                                            <td className="px-6 py-4 flex justify-center space-x-3">
                                                <button
                                                    className="text-red-600 hover:underline cursor-pointer"
                                                    onClick={() =>
                                                        handleDelete(
                                                            file.id,
                                                            "/admin/repository-practice/"
                                                        )
                                                    }
                                                >
                                                    <Trash2Icon />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center p-4"
                                        >
                                            Tidak ada repository praktikum
                                            ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {/* Pagination */}
                        <div className="flex items-center justify-between p-4">
                            <TableDataCount data={acceptedRepository} />
                            <Pagination data={acceptedRepository} />
                        </div>
                    </div>

                    {/* Modal Request Repository */}
                    <Modal
                        isModalOpen={isRequestModalOpen}
                        onClose={handleCloseRequestModal}
                        title="Request Repository"
                        modalStyle="max-w-6xl"
                    >
                        <div className="space-y-4">
                            {selectedFile ? (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-lg font-semibold">
                                            Preview File
                                        </h3>
                                        <button
                                            onClick={() =>
                                                setSelectedFile(null)
                                            }
                                            className="text-blue-500 hover:text-blue-700 cursor-pointer underline"
                                        >
                                            Kembali ke Daftar
                                        </button>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <div className="mb-4">
                                            <h4 className="font-semibold mb-2">
                                                Informasi File:
                                            </h4>
                                            <p>Nama: {selectedFile.name}</p>
                                            <p>Tipe: {selectedFile.type}</p>
                                            <p>
                                                Uploader:{" "}
                                                {selectedFile.user?.name || "-"}
                                            </p>
                                            <p>
                                                Waktu Upload:{" "}
                                                {formatDateTime(
                                                    selectedFile.created_at
                                                )}
                                            </p>
                                        </div>
                                        <div className="flex justify-center">
                                            <iframe
                                                src={`/storage/${selectedFile.file_path}`}
                                                className="w-full h-[600px] border border-gray-200 rounded-lg"
                                                title="File Preview"
                                            />
                                        </div>
                                        <div className="flex justify-end space-x-3 mt-4">
                                            <button
                                                onClick={() =>
                                                    setIsDeclineModalOpen(true)
                                                }
                                                className={`text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg ${
                                                    !auth.permissions.includes(
                                                        "acc or reject repository practice"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "acc or reject repository practice"
                                                    )
                                                }
                                            >
                                                Tolak
                                            </button>
                                            <button
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "acc or reject repository practice"
                                                    )
                                                }
                                                onClick={() =>
                                                    handleAccept(
                                                        selectedFile.id
                                                    )
                                                }
                                                className={`text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg ${
                                                    !auth.permissions.includes(
                                                        "acc or reject repository practice"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                            >
                                                Terima
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                                    <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                        <tr>
                                            <th className="px-6 py-3">
                                                Nama File
                                            </th>
                                            <th className="px-6 py-3">Tipe</th>
                                            <th className="px-6 py-3">
                                                Uploader
                                            </th>
                                            <th className="px-6 py-3">
                                                Waktu Upload
                                            </th>
                                            <th className="px-6 py-3">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pendingRequests &&
                                        pendingRequests.length > 0 ? (
                                            pendingRequests.map((request) => (
                                                <tr
                                                    key={request.id}
                                                    className="bg-white text-center border-b border-gray-100"
                                                >
                                                    <td className="px-6 py-4">
                                                        {request.name}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {request.type}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {request.user?.name ||
                                                            "-"}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {formatDateTime(
                                                            request.created_at
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 flex justify-center space-x-3">
                                                        <button
                                                            className="text-blue-600 hover:underline cursor-pointer"
                                                            onClick={() =>
                                                                handlePreviewFile(
                                                                    request
                                                                )
                                                            }
                                                        >
                                                            Lihat File
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="text-center p-4"
                                                >
                                                    Tidak ada request repository
                                                    yang pending.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </Modal>

                    {/* Modal Form Tolak Repository */}
                    <Modal
                        isModalOpen={isDeclineModalOpen}
                        onClose={() => {
                            setIsDeclineModalOpen(false);
                            setDeclineNote("");
                        }}
                        title="Tolak Repository"
                        modalStyle="max-w-2xl"
                    >
                        <div className="space-y-4">
                            <div>
                                <label
                                    htmlFor="admin_notes"
                                    className="block text-sm font-medium text-gray-700 mb-1"
                                >
                                    Catatan Admin
                                </label>
                                <textarea
                                    id="admin_notes"
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Berikan alasan mengapa repository ditolak..."
                                    value={declineNote}
                                    onChange={(e) =>
                                        setDeclineNote(e.target.value)
                                    }
                                />
                            </div>
                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={() => {
                                        setIsDeclineModalOpen(false);
                                        setDeclineNote("");
                                    }}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                                >
                                    Batal
                                </button>
                                <button
                                    onClick={() =>
                                        handleDecline(selectedFile.id)
                                    }
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg"
                                >
                                    Tolak Repository
                                </button>
                            </div>
                        </div>
                    </Modal>
                </div>
            )}
        </div>
    );
};

export default RepositoryPractice;
