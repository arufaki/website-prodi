import { Head, router } from "@inertiajs/react";
import { Edit, EyeIcon, Trash } from "lucide-react";
import CreateAgenda from "../../Components/Admin/Agenda/CreateAgenda";
import ViewAgenda from "../../Components/Admin/Agenda/ViewAgenda";
import { useState } from "react";
import Swal from "sweetalert2";

const Agenda = ({ agenda }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [viewData, setViewData] = useState(null);

    const formatDate = (dateString) => {
        const options = {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        };
        return new Date(dateString).toLocaleDateString("id-ID", options);
    };

    const getStatusLabel = (status) => {
        const statusMap = {
            akan_datang: "Akan Datang",
            sedang_berlangsung: "Sedang Berlangsung",
            selesai: "Selesai",
        };
        return statusMap[status] || status;
    };

    const handleEdit = (item) => {
        setEditData(item);
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Apakah Anda yakin?",
            text: "Data yang dihapus tidak dapat dikembalikan!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(`/admin/agenda/${id}`, {
                    _method: "DELETE",
                    onSuccess: () => {
                        Swal.fire(
                            "Terhapus!",
                            "Data agenda berhasil dihapus.",
                            "success"
                        );
                    },
                    onError: () => {
                        Swal.fire(
                            "Error!",
                            "Terjadi kesalahan saat menghapus data.",
                            "error"
                        );
                    },
                });
            }
        });
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditData(null);
    };

    const handleView = (item) => {
        setViewData(item);
        setIsViewModalOpen(true);
    };

    return (
        <>
            <Head title="Agenda" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Agenda</h1>
                    <button
                        onClick={() => {
                            setEditData(null);
                            setIsModalOpen(true);
                        }}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer"
                    >
                        Tambah Agenda
                    </button>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Judul
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tanggal Mulai
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tanggal Selesai
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Lokasi
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Status
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {agenda && agenda.length > 0 ? (
                                agenda.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {item.judul}
                                        </td>
                                        <td className="px-6 py-4">
                                            {formatDate(item.tanggal_mulai)}
                                        </td>
                                        <td className="px-6 py-4">
                                            {formatDate(item.tanggal_selesai)}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.lokasi}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium
                                                ${
                                                    item.status ===
                                                    "akan_datang"
                                                        ? "bg-yellow-100 text-yellow-800"
                                                        : item.status ===
                                                          "sedang_berlangsung"
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-gray-100 text-gray-800"
                                                }`}
                                            >
                                                {getStatusLabel(item.status)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                onClick={() => handleView(item)}
                                                className="text-green-600 hover:underline cursor-pointer"
                                            >
                                                <EyeIcon />
                                            </button>
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="text-blue-600 hover:underline cursor-pointer"
                                            >
                                                <Edit />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleDelete(item.id)
                                                }
                                                className="text-red-600 hover:underline cursor-pointer"
                                            >
                                                <Trash />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr className="bg-white text-center">
                                    <td colSpan="6" className="px-6 py-4">
                                        Tidak ada data agenda
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <ViewAgenda
                isModalOpen={isViewModalOpen}
                setIsModalOpen={setIsViewModalOpen}
                agendaData={viewData}
            />
            <CreateAgenda
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                editData={editData}
                onClose={handleCloseModal}
            />
        </>
    );
};

export default Agenda;
