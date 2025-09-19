import PaginationFrontEnd from "../../Elements/PaginationFrontEnd";
import { Edit, Trash } from "react-feather";

const MahasiswaTable = ({ data, auth, onEdit, onDelete, getStatusBadge }) => {
    return (
        <div className="relative overflow-x-auto sm:rounded-lg">
            <PaginationFrontEnd data={data} itemsPerPage={10}>
                {({ paginatedData, currentPage }) => (
                    <>
                        <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                            <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                                <tr>
                                    <th scope="col" className="px-6 py-3">
                                        No
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        NIM
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Nama Mahasiswa
                                    </th>
                                    <th scope="col" className="px-6 py-3">
                                        Tahun Masuk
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
                                {paginatedData.length > 0 ? (
                                    paginatedData.map((mahasiswa, index) => {
                                        const statusBadge = getStatusBadge(
                                            mahasiswa.status
                                        );
                                        const currentNumber =
                                            (currentPage - 1) * 15 + index + 1;

                                        return (
                                            <tr
                                                key={mahasiswa.id}
                                                className="bg-white text-center border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150"
                                            >
                                                <td className="px-6 py-4 font-medium">
                                                    {currentNumber}
                                                </td>
                                                <td className="px-6 py-4 font-mono">
                                                    {mahasiswa.nim}
                                                </td>
                                                <td className="px-6 py-4 text-left">
                                                    {mahasiswa.nama}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {mahasiswa.tahun_masuk}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusBadge.className}`}
                                                    >
                                                        {statusBadge.label}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 flex justify-center space-x-3">
                                                    <button
                                                        className={`text-blue-600 hover:text-blue-800 transition-colors duration-150 ${
                                                            !auth.permissions.includes(
                                                                "edit mahasiswa"
                                                            )
                                                                ? "opacity-50 cursor-not-allowed"
                                                                : "cursor-pointer"
                                                        }`}
                                                        onClick={() =>
                                                            onEdit(mahasiswa)
                                                        }
                                                        disabled={
                                                            !auth.permissions.includes(
                                                                "edit mahasiswa"
                                                            )
                                                        }
                                                        title="Edit Mahasiswa"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        className={`text-red-600 hover:text-red-800 transition-colors duration-150 ${
                                                            !auth.permissions.includes(
                                                                "delete mahasiswa"
                                                            )
                                                                ? "opacity-50 cursor-not-allowed"
                                                                : "cursor-pointer"
                                                        }`}
                                                        onClick={() =>
                                                            onDelete(
                                                                mahasiswa.id,
                                                                "/admin/mahasiswa/"
                                                            )
                                                        }
                                                        disabled={
                                                            !auth.permissions.includes(
                                                                "delete mahasiswa"
                                                            )
                                                        }
                                                        title="Hapus Mahasiswa"
                                                    >
                                                        <Trash size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center p-8 text-gray-500"
                                        >
                                            <div className="flex flex-col items-center gap-2">
                                                <div className="text-4xl">
                                                    📚
                                                </div>
                                                <p className="text-lg font-medium">
                                                    Tidak ada data yang sesuai
                                                </p>
                                                <p className="text-sm">
                                                    Coba ubah atau reset filter
                                                    pencarian
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </>
                )}
            </PaginationFrontEnd>
        </div>
    );
};

export default MahasiswaTable;
