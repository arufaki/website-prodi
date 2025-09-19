import { Edit, Eye, Trash } from "react-feather";

const QuestionTable = ({ data, onView, onEdit, onDelete, auth }) => {
    return (
        <>
            <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                    <tr>
                        <th className="px-6 py-3">Nama Tracer Study</th>
                        <th className="px-6 py-3">Tipe Responden</th>
                        <th className="px-6 py-3">Tahun Pembuatan</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {data?.length > 0 ? (
                        data.map((item, index) => (
                            <tr
                                className="bg-white border-b border-gray-100"
                                key={index}
                            >
                                <td className="px-6 py-4 text-center">
                                    {item.name}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {item.respondent_type}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {item.year}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span
                                        className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                                            item.is_active == 1
                                                ? "bg-green-200 text-green-800"
                                                : "bg-red-200 text-red-800"
                                        }`}
                                    >
                                        {item.is_active == 1
                                            ? "Aktif"
                                            : "Nonaktif"}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex justify-center space-x-3">
                                    <button
                                        className={`text-green-600 hover:underline cursor-pointer`}
                                        onClick={() => onView(item)}
                                    >
                                        <Eye />
                                    </button>
                                    <button
                                        className={`text-blue-600 hover:underline cursor-pointer ${
                                            !auth.permissions.includes(
                                                "edit paket pertanyaan"
                                            )
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                        onClick={() => onEdit(item)}
                                        disabled={
                                            !auth.permissions.includes(
                                                "edit paket pertanyaan"
                                            )
                                        }
                                    >
                                        <Edit />
                                    </button>
                                    <button
                                        className={`text-red-600 hover:underline cursor-pointer ${
                                            !auth.permissions.includes(
                                                "delete paket pertanyaan"
                                            )
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            onDelete(
                                                item.id,
                                                "/admin/tracerstudy/"
                                            )
                                        }
                                        disabled={
                                            !auth.permissions.includes(
                                                "delete paket pertanyaan"
                                            )
                                        }
                                    >
                                        <Trash />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={5} className="text-center p-4">
                                Tidak ada data questions ditemukan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </>
    );
};

export default QuestionTable;
