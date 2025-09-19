import { Head } from "@inertiajs/react";
import { EyeIcon, PencilIcon, TrashIcon } from "lucide-react";
import { useState } from "react";
import CrudKurikulum from "../../Components/Admin/Kurikulum/CrudKurikulum";
import CrudMatkul from "../../Components/Admin/Kurikulum/CrudMatkul";
import SetKurikulum from "../../Components/Admin/Kurikulum/SetKurikulum";
import { router } from "@inertiajs/react";
import Swal from "sweetalert2";
import ViewKurikulum from "../../Components/Admin/Kurikulum/ViewKurikulum";
import SetPrasyarat from "../../Components/Admin/Kurikulum/SetPrasyarat";

const Kurikulum = ({
    curriculums,
    courses,
    semesters,
    curriculumCourses,
    auth,
}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalMatkulOpen, setIsModalMatkulOpen] = useState(false);
    const [isModalSetKurikulumOpen, setIsModalSetKurikulumOpen] =
        useState(false);
    const [isModalViewOpen, setIsModalViewOpen] = useState(false);
    const [isModalSetPrasyaratOpen, setIsModalSetPrasyaratOpen] =
        useState(false);
    const [selectedCurriculum, setSelectedCurriculum] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const handleEdit = (curriculum) => {
        // Ambil data mata kuliah untuk kurikulum yang dipilih
        const curriculumData = curriculumCourses[curriculum.id];
        setSelectedCurriculum({
            ...curriculum,
            semesters: curriculumData?.semesters || {},
        });
        setIsModalSetKurikulumOpen(true);
    };

    const handleView = (curriculum) => {
        // Ambil data mata kuliah untuk kurikulum yang dipilih
        const curriculumData = curriculumCourses[curriculum.id];
        setSelectedCurriculum({
            ...curriculum,
            semesters: curriculumData?.semesters || {},
        });
        setIsModalViewOpen(true);
    };

    const handleDelete = (curriculum) => {
        Swal.fire({
            title: "Apakah kamu yakin?",
            text: `Kurikulum "${curriculum.nama}" akan dihapus!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(
                    `/admin/curriculumcourses/${curriculum.id}`,
                    {
                        _method: "delete",
                    },
                    {
                        onSuccess: () => {
                            Swal.fire(
                                "Terhapus!",
                                "Kurikulum berhasil dihapus.",
                                "success"
                            );
                        },
                        onError: () => {
                            Swal.fire(
                                "Gagal!",
                                "Terjadi kesalahan saat menghapus kurikulum.",
                                "error"
                            );
                        },
                    }
                );
            }
        });
    };

    const handleSetPrasyarat = (course) => {
        setSelectedCourse(course);
        setIsModalSetPrasyaratOpen(true);
    };

    return (
        <>
            <Head title="Kurikulum" />
            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Daftar Kurikulum</h1>
                    <div className="flex flex-row gap-2">
                        <button
                            className={`text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 focus:outline-none dark:focus:ring-green-800 mt-3 cursor-pointer ${
                                !auth.permissions.includes("add kurikulum")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            onClick={() => setIsModalOpen(true)}
                            disabled={
                                !auth.permissions.includes("add kurikulum")
                            }
                        >
                            Tambah Kurikulum
                        </button>
                        <button
                            className={`text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 focus:outline-none dark:focus:ring-red-800 mt-3 cursor-pointer ${
                                !auth.permissions.includes("add matkul")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            onClick={() => setIsModalMatkulOpen(true)}
                            disabled={!auth.permissions.includes("add matkul")}
                        >
                            Tambah Matkul
                        </button>
                        <button
                            className={`text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 mt-3 cursor-pointer ${
                                !auth.permissions.includes("set matkul")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            onClick={() => {
                                setSelectedCurriculum(null);
                                setIsModalSetKurikulumOpen(true);
                            }}
                            disabled={!auth.permissions.includes("set matkul")}
                        >
                            Set Kurikulum
                        </button>
                        <button
                            className={`text-white bg-yellow-700 hover:bg-yellow-800 focus:ring-4 focus:ring-yellow-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-yellow-600 dark:hover:bg-yellow-700 focus:outline-none dark:focus:ring-yellow-800 mt-3 cursor-pointer ${
                                !auth.permissions.includes("set prasyarat")
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            onClick={() => {
                                setSelectedCourse(null);

                                setIsModalSetPrasyaratOpen(true);
                            }}
                            disabled={
                                !auth.permissions.includes("set prasyarat")
                            }
                        >
                            Set Prasyarat
                        </button>
                    </div>
                </div>
                <div className="relative overflow-x-auto sm:rounded-lg">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Nama Kurikulum
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tahun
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
                            {Object.values(curriculumCourses).map(
                                (curriculum) => (
                                    <tr
                                        key={curriculum.id}
                                        className="bg-white text-center border-b border-gray-100"
                                    >
                                        <td className="px-6 py-4">
                                            {curriculum.nama}
                                        </td>
                                        <td className="px-6 py-4">
                                            {curriculum.tahun}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs ${
                                                    curriculum.is_active
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-red-100 text-red-800"
                                                }`}
                                            >
                                                {curriculum.is_active
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 flex justify-center space-x-3">
                                            <button
                                                className="text-green-600 hover:underline cursor-pointer"
                                                onClick={() =>
                                                    handleView(curriculum)
                                                }
                                            >
                                                <EyeIcon className="w-6 h-6" />
                                            </button>
                                            <button
                                                className={`text-blue-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "edit kurikulum"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleEdit(curriculum)
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "edit kurikulum"
                                                    )
                                                }
                                            >
                                                <PencilIcon className="w-6 h-6" />
                                            </button>
                                            <button
                                                className={`text-red-600 hover:underline cursor-pointer ${
                                                    !auth.permissions.includes(
                                                        "delete kurikulum"
                                                    )
                                                        ? "opacity-50 cursor-not-allowed"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleDelete(curriculum)
                                                }
                                                disabled={
                                                    !auth.permissions.includes(
                                                        "delete kurikulum"
                                                    )
                                                }
                                            >
                                                <TrashIcon className="w-6 h-6" />
                                            </button>
                                        </td>
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>
                    <ViewKurikulum
                        isModalOpen={isModalViewOpen}
                        setIsModalOpen={setIsModalViewOpen}
                        selectedCurriculum={selectedCurriculum}
                    />
                    <SetKurikulum
                        isModalOpen={isModalSetKurikulumOpen}
                        setIsModalOpen={setIsModalSetKurikulumOpen}
                        courses={courses}
                        curriculums={curriculums}
                        semesters={semesters}
                        selectedCurriculum={selectedCurriculum}
                        auth={auth}
                    />
                    <CrudMatkul
                        isModalOpen={isModalMatkulOpen}
                        setIsModalOpen={setIsModalMatkulOpen}
                        courses={courses}
                        auth={auth}
                    />
                    <CrudKurikulum
                        isModalOpen={isModalOpen}
                        setIsModalOpen={setIsModalOpen}
                        curriculums={curriculums}
                        auth={auth}
                    />
                    <SetPrasyarat
                        isModalOpen={isModalSetPrasyaratOpen}
                        setIsModalOpen={setIsModalSetPrasyaratOpen}
                        selectedCourse={selectedCourse}
                        setSelectedCourse={setSelectedCourse}
                        courses={courses}
                    />
                </div>
            </div>
        </>
    );
};

export default Kurikulum;
