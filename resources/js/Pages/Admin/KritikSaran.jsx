import { Head } from "@inertiajs/react";
import dayjs from "dayjs";
import { EyeIcon, TrashIcon } from "lucide-react";
import trimTitle from "../../utils/trimText";
import useCrud from "../../hooks/useCrud";
import { useState } from "react";
import Modal from "../../Components/Elements/Modal";
import TableDataCount from "../../Components/Elements/TableDataCount";
import Pagination from "../../Components/Elements/Pagination";

const KritikSaran = ({ kritikSaran, auth }) => {
    const { handleDelete } = useCrud();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedData, setSelectedData] = useState(null);

    const handleOpenModal = (data) => {
        setSelectedData(data);
        setIsModalOpen(true);
    };

    return (
        <>
            <Head title="Kritik & Saran" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">
                        Daftar Kritik & Saran
                    </h1>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg mt-2">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Nama
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Email
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Kritik & Saran
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tanggal
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        {kritikSaran?.data?.length > 0 ? (
                            <tbody>
                                {kritikSaran?.data?.map((item) => (
                                    <tr className="bg-white text-center border-b border-gray-100">
                                        <td className="px-6 py-4">
                                            {item.nama}
                                        </td>
                                        <td className="px-6 py-4">
                                            {item.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            {trimTitle(item.pesan, 5)}
                                        </td>
                                        <td className="px-6 py-4">
                                            {dayjs(item.created_at).format(
                                                "DD MMMM YYYY"
                                            )}
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className="text-green-600 hover:underline cursor-pointer"
                                                onClick={() =>
                                                    handleOpenModal(item)
                                                }
                                            >
                                                <EyeIcon className="w-6 h-6" />
                                            </button>

                                            <button
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete kritik saran"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleDelete(
                                                        item.id,
                                                        "/admin/kritik-saran/"
                                                    )
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete kritik saran"
                                                    )
                                                }
                                            >
                                                <TrashIcon className="w-6 h-6" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        ) : (
                            <tbody>
                                <tr>
                                    <td colSpan={5} className="text-center">
                                        Tidak ada data
                                    </td>
                                </tr>
                            </tbody>
                        )}
                    </table>
                    <div className="flex items-center justify-between p-4">
                        <TableDataCount data={kritikSaran} />
                        <Pagination data={kritikSaran} />
                    </div>
                </div>
            </div>

            <Modal
                isModalOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Detail Kritik & Saran"
                modalStyle="max-w-2xl"
            >
                {selectedData && (
                    <div className="bg-white rounded-lg">
                        <div className="border-b border-gray-200 pb-4 mb-4">
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-blue-600 text-xl font-semibold">
                                        {selectedData.nama
                                            .charAt(0)
                                            .toUpperCase()}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        {selectedData.nama}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        {selectedData.email}
                                    </p>
                                </div>
                            </div>
                            <div className="text-sm text-gray-500">
                                Dikirim pada{" "}
                                {dayjs(selectedData.created_at).format(
                                    "DD MMMM YYYY, HH:mm"
                                )}
                            </div>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                            <h4 className="text-sm font-medium text-gray-700 mb-2">
                                Pesan
                            </h4>
                            <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">
                                {selectedData.pesan}
                            </p>
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 cursor-pointer"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default KritikSaran;
