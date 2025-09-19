import FormModal from "../../Components/Elements/FormModal";
import InputField from "../../Components/Elements/InputField";
import { Edit, Trash, Plus, Eye, Save } from "react-feather";
import { Head, router, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const VisiMisi = ({ visiMisi, auth }) => {
    const { flash } = usePage().props;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const [currentData, setCurrentData] = useState({
        visi: "",
        misi: [""],
        tujuan: [""],
        sasaran: [""],
    });

    // // Handle flash messages
    // useEffect(() => {
    //     if (flash?.success) {
    //         toast.success(flash.success);
    //     }
    //     if (flash?.error) {
    //         toast.error(flash.error);
    //     }
    // }, [flash]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePointChange = (type, index, value) => {
        setCurrentData((prev) => ({
            ...prev,
            [type]: prev[type].map((item, i) => (i === index ? value : item)),
        }));
    };

    const addPoint = (type) => {
        setCurrentData((prev) => ({
            ...prev,
            [type]: [...prev[type], ""],
        }));
    };

    const removePoint = (type, index) => {
        if (currentData[type].length > 1) {
            setCurrentData((prev) => ({
                ...prev,
                [type]: prev[type].filter((_, i) => i !== index),
            }));
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsProcessing(true);
        setErrors({});

        // Validasi data
        if (!currentData.visi.trim()) {
            setErrors({ visi: "Visi harus diisi" });
            setIsProcessing(false);
            return;
        }

        const validMisi = currentData.misi.filter((item) => item.trim());
        const validTujuan = currentData.tujuan.filter((item) => item.trim());
        const validSasaran = currentData.sasaran.filter((item) => item.trim());

        if (validMisi.length === 0) {
            setErrors({ misi: "Minimal harus ada satu misi" });
            setIsProcessing(false);
            return;
        }

        if (validTujuan.length === 0) {
            setErrors({ tujuan: "Minimal harus ada satu tujuan" });
            setIsProcessing(false);
            return;
        }

        if (validSasaran.length === 0) {
            setErrors({ sasaran: "Minimal harus ada satu sasaran" });
            setIsProcessing(false);
            return;
        }

        // Prepare bulk data
        const bulkData = [];

        // Add visi
        bulkData.push({
            type: "visi",
            content: currentData.visi.trim(),
            order: 1,
        });

        // Add misi (multiple points)
        validMisi.forEach((misi, index) => {
            bulkData.push({
                type: "misi",
                content: misi.trim(),
                order: index + 1,
            });
        });

        // Add tujuan (multiple points)
        validTujuan.forEach((tujuan, index) => {
            bulkData.push({
                type: "tujuan",
                content: tujuan.trim(),
                order: index + 1,
            });
        });

        // Add sasaran (multiple points)
        validSasaran.forEach((sasaran, index) => {
            bulkData.push({
                type: "sasaran",
                content: sasaran.trim(),
                order: index + 1,
            });
        });

        // Submit bulk data
        router.post(
            "/admin/visi-misi",
            { bulk_data: bulkData },
            {
                onSuccess: () => {
                    setIsModalOpen(false);
                    setIsProcessing(false);
                    setCurrentData({
                        visi: "",
                        misi: [""],
                        tujuan: [""],
                        sasaran: [""],
                    });
                },
                onError: (errors) => {
                    setErrors(errors);
                    setIsProcessing(false);
                },
            }
        );
    };

    const handleDelete = (id) => {
        if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
            router.delete(`/admin/visi-misi/${id}`, {
                onSuccess: () => {
                    router.get("/admin/visi-misi");
                },
            });
        }
    };

    const handleEditClick = () => {
        setCurrentData({
            visi: visiMisi?.visi?.[0]?.content || "",
            misi:
                visiMisi?.misi?.length > 0
                    ? visiMisi.misi.map((item) => item.content)
                    : [""],
            tujuan:
                visiMisi?.tujuan?.length > 0
                    ? visiMisi.tujuan.map((item) => item.content)
                    : [""],
            sasaran:
                visiMisi?.sasaran?.length > 0
                    ? visiMisi.sasaran.map((item) => item.content)
                    : [""],
        });
        setIsEditMode(true);
        setIsModalOpen(true);
    };

    const openModal = () => {
        setCurrentData({
            visi: visiMisi?.visi?.[0]?.content || "",
            misi:
                visiMisi?.misi?.length > 0
                    ? visiMisi.misi.map((item) => item.content)
                    : [""],
            tujuan:
                visiMisi?.tujuan?.length > 0
                    ? visiMisi.tujuan.map((item) => item.content)
                    : [""],
            sasaran:
                visiMisi?.sasaran?.length > 0
                    ? visiMisi.sasaran.map((item) => item.content)
                    : [""],
        });
        setIsModalOpen(true);
    };

    return (
        <>
            <Head title="Visi & Misi" />

            <div className="p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-2">
                            Manajemen Visi & Misi
                        </h1>
                        <p className="text-gray-600">
                            Kelola visi, tujuan, dan sasaran program studi
                        </p>
                    </div>
                    <button
                        onClick={() => openModal()}
                        className={`flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-xl px-6 py-3 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 ${
                            !auth.permissions.includes("edit visi misi")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={!auth.permissions.includes("edit visi misi")}
                    >
                        <Edit size={18} />
                        <span>Edit Visi & Misi</span>
                    </button>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Visi Section */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                        <div className="flex items-center mb-4">
                            <div className="bg-blue-600 rounded-lg p-2 mr-3">
                                <Eye className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-blue-700">
                                VISI
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            {visiMisi?.visi?.length > 0 ? (
                                visiMisi.visi.map((item, index) => (
                                    <p
                                        key={index}
                                        className="text-gray-700 leading-relaxed text-justify"
                                    >
                                        {item.content}
                                    </p>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <Eye
                                        className="mx-auto text-gray-400 mb-2"
                                        size={32}
                                    />
                                    <p className="text-gray-500 italic">
                                        Belum ada visi yang ditambahkan.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Misi Section */}
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                        <div className="flex items-center mb-4">
                            <div className="bg-green-600 rounded-lg p-2 mr-3">
                                <Save className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-green-700">
                                MISI
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            {visiMisi?.misi?.length > 0 ? (
                                <ol className="space-y-3">
                                    {visiMisi.misi.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start space-x-3"
                                        >
                                            <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white text-sm font-bold rounded-full flex-shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <span className="text-gray-700 leading-relaxed text-justify">
                                                {item.content}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <div className="text-center py-8">
                                    <Save
                                        className="mx-auto text-gray-400 mb-2"
                                        size={32}
                                    />
                                    <p className="text-gray-500 italic">
                                        Belum ada misi yang ditambahkan.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Tujuan Section */}
                    <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
                        <div className="flex items-center mb-4">
                            <div className="bg-red-600 rounded-lg p-2 mr-3">
                                <Save className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-red-700">
                                TUJUAN
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            {visiMisi?.tujuan?.length > 0 ? (
                                <ol className="space-y-3">
                                    {visiMisi.tujuan.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start space-x-3"
                                        >
                                            <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white text-sm font-bold rounded-full flex-shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <span className="text-gray-700 leading-relaxed text-justify">
                                                {item.content}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <div className="text-center py-8">
                                    <Save
                                        className="mx-auto text-gray-400 mb-2"
                                        size={32}
                                    />
                                    <p className="text-gray-500 italic">
                                        Belum ada tujuan yang ditambahkan.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sasaran Section */}
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                        <div className="flex items-center mb-4">
                            <div className="bg-purple-600 rounded-lg p-2 mr-3">
                                <Plus className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-purple-700">
                                SASARAN
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            {visiMisi?.sasaran?.length > 0 ? (
                                <ol className="space-y-3">
                                    {visiMisi.sasaran.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start space-x-3"
                                        >
                                            <span className="flex items-center justify-center w-6 h-6 bg-purple-600 text-white text-sm font-bold rounded-full flex-shrink-0 mt-0.5">
                                                {index + 1}
                                            </span>
                                            <span className="text-gray-700 leading-relaxed text-justify">
                                                {item.content}
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <div className="text-center py-8">
                                    <Plus
                                        className="mx-auto text-gray-400 mb-2"
                                        size={32}
                                    />
                                    <p className="text-gray-500 italic">
                                        Belum ada sasaran yang ditambahkan.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Modal */}
                <FormModal
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleFormSubmit}
                    title="Edit Visi & Misi Program Studi"
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                    disabled={isProcessing}
                >
                    <div className="space-y-8">
                        {/* Visi */}
                        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                            <div className="flex items-center mb-4">
                                <div className="bg-blue-600 rounded-lg p-2 mr-3">
                                    <Eye className="text-white" size={16} />
                                </div>
                                <label className="text-lg font-bold text-blue-700">
                                    VISI PROGRAM STUDI
                                </label>
                            </div>
                            <textarea
                                id="visi"
                                name="visi"
                                value={currentData.visi}
                                onChange={handleInputChange}
                                rows={4}
                                className="w-full px-4 py-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-3 focus:ring-blue-200 focus:border-blue-500 text-gray-700 placeholder-gray-400 resize-none"
                                placeholder="Masukkan visi program studi..."
                            />
                            {errors.visi && (
                                <p className="text-red-500 text-sm mt-2 flex items-center">
                                    <span className="mr-1">⚠️</span>
                                    {errors.visi}
                                </p>
                            )}
                        </div>

                        {/* Misi */}
                        <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="bg-red-600 rounded-lg p-2 mr-3">
                                        <Save
                                            className="text-white"
                                            size={16}
                                        />
                                    </div>
                                    <label className="text-lg font-bold text-red-700">
                                        MISI PROGRAM STUDI
                                    </label>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addPoint("misi")}
                                    className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition duration-200"
                                >
                                    <Plus size={14} />
                                    <span>Tambah</span>
                                </button>
                            </div>

                            <div className="space-y-3">
                                {currentData.misi.map((point, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-red-200"
                                    >
                                        <span className="flex items-center justify-center w-6 h-6 bg-red-600 text-white text-sm font-bold rounded-full flex-shrink-0 mt-1">
                                            {index + 1}
                                        </span>
                                        <textarea
                                            value={point}
                                            onChange={(e) =>
                                                handlePointChange(
                                                    "misi",
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                            rows={2}
                                            className="flex-1 px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-500 text-gray-700 placeholder-gray-400 resize-none"
                                            placeholder={`Masukkan misi ke-${
                                                index + 1
                                            }...`}
                                        />
                                        {currentData.misi.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removePoint("misi", index)
                                                }
                                                className="flex items-center justify-center w-8 h-8 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition duration-200 mt-1"
                                            >
                                                <Trash size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {errors.misi && (
                                <p className="text-red-500 text-sm mt-2 flex items-center">
                                    <span className="mr-1">⚠️</span>
                                    {errors.misi}
                                </p>
                            )}
                        </div>

                        {/* Tujuan */}
                        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="bg-green-600 rounded-lg p-2 mr-3">
                                        <Save
                                            className="text-white"
                                            size={16}
                                        />
                                    </div>
                                    <label className="text-lg font-bold text-green-700">
                                        TUJUAN PROGRAM STUDI
                                    </label>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addPoint("tujuan")}
                                    className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition duration-200"
                                >
                                    <Plus size={14} />
                                    <span>Tambah</span>
                                </button>
                            </div>

                            <div className="space-y-3">
                                {currentData.tujuan.map((point, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-green-200"
                                    >
                                        <span className="flex items-center justify-center w-6 h-6 bg-green-600 text-white text-sm font-bold rounded-full flex-shrink-0 mt-1">
                                            {index + 1}
                                        </span>
                                        <textarea
                                            value={point}
                                            onChange={(e) =>
                                                handlePointChange(
                                                    "tujuan",
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                            rows={2}
                                            className="flex-1 px-3 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-500 text-gray-700 placeholder-gray-400 resize-none"
                                            placeholder={`Masukkan tujuan ke-${
                                                index + 1
                                            }...`}
                                        />
                                        {currentData.tujuan.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removePoint("tujuan", index)
                                                }
                                                className="flex items-center justify-center w-8 h-8 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition duration-200 mt-1"
                                            >
                                                <Trash size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {errors.tujuan && (
                                <p className="text-red-500 text-sm mt-2 flex items-center">
                                    <span className="mr-1">⚠️</span>
                                    {errors.tujuan}
                                </p>
                            )}
                        </div>

                        {/* Sasaran */}
                        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="bg-purple-600 rounded-lg p-2 mr-3">
                                        <Plus
                                            className="text-white"
                                            size={16}
                                        />
                                    </div>
                                    <label className="text-lg font-bold text-purple-700">
                                        SASARAN PROGRAM STUDI
                                    </label>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => addPoint("sasaran")}
                                    className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition duration-200"
                                >
                                    <Plus size={14} />
                                    <span>Tambah</span>
                                </button>
                            </div>

                            <div className="space-y-3">
                                {currentData.sasaran.map((point, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-purple-200"
                                    >
                                        <span className="flex items-center justify-center w-6 h-6 bg-purple-600 text-white text-sm font-bold rounded-full flex-shrink-0 mt-1">
                                            {index + 1}
                                        </span>
                                        <textarea
                                            value={point}
                                            onChange={(e) =>
                                                handlePointChange(
                                                    "sasaran",
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                            rows={2}
                                            className="flex-1 px-3 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-500 text-gray-700 placeholder-gray-400 resize-none"
                                            placeholder={`Masukkan sasaran ke-${
                                                index + 1
                                            }...`}
                                        />
                                        {currentData.sasaran.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removePoint(
                                                        "sasaran",
                                                        index
                                                    )
                                                }
                                                className="flex items-center justify-center w-8 h-8 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition duration-200 mt-1"
                                            >
                                                <Trash size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {errors.sasaran && (
                                <p className="text-red-500 text-sm mt-2 flex items-center">
                                    <span className="mr-1">⚠️</span>
                                    {errors.sasaran}
                                </p>
                            )}
                        </div>
                    </div>
                </FormModal>
            </div>
        </>
    );
};

export default VisiMisi;
