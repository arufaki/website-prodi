import { Head, router } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Edit, Plus, Trash, Save, Book, UserCheck } from "react-feather";

const ProfilLulusan = ({ profiles, auth }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    const [state, setState] = useState({
        profil: [""],
        kompetensi_prodi: [""],
        kompetensi_universitas: [""],
    });

    useEffect(() => {
        setState({
            profil: profiles?.profil?.map((i) => i.content) ?? [""],
            kompetensi_prodi: profiles?.kompetensi_prodi?.map(
                (i) => i.content
            ) ?? [""],
            kompetensi_universitas: profiles?.kompetensi_universitas?.map(
                (i) => i.content
            ) ?? [""],
        });
    }, [profiles]);

    const addPoint = (type) => {
        setState((p) => ({ ...p, [type]: [...p[type], ""] }));
    };

    const removePoint = (type, idx) => {
        setState((p) => ({
            ...p,
            [type]: p[type].filter((_, i) => i !== idx),
        }));
    };

    const handleChange = (type, idx, val) => {
        setState((p) => ({
            ...p,
            [type]: p[type].map((v, i) => (i === idx ? val : v)),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);
        setErrors({});

        const bulk = [];
        ["profil", "kompetensi_prodi", "kompetensi_universitas"].forEach(
            (type) => {
                state[type]
                    .filter((s) => s && s.trim())
                    .forEach((content, index) => {
                        bulk.push({
                            type,
                            content: content.trim(),
                            order: index + 1,
                        });
                    });
            }
        );

        if (bulk.length === 0) {
            setErrors({ form: "Minimal isi satu data." });
            setIsProcessing(false);
            return;
        }

        router.post(
            "/admin/profil-lulusan",
            { bulk_data: bulk },
            {
                onFinish: () => setIsProcessing(false),
                onSuccess: () => setIsModalOpen(false),
                onError: (e) => setErrors(e),
            }
        );
    };

    return (
        <>
            <Head title="Profil Lulusan" />
            <div className="p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                            Manajemen Profil Lulusan
                        </h1>
                        <p className="text-gray-600">
                            Kelola Profil Lulusan dan Kompetensi
                        </p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className={`flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-xl px-6 py-3 transition shadow-lg ${
                            !auth.permissions.includes("edit profil lulusan")
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                        disabled={
                            !auth.permissions.includes("edit profil lulusan")
                        }
                    >
                        <Edit size={18} />
                        <span>Edit Data</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border">
                        <div className="flex items-center mb-4">
                            <div className="bg-blue-600 rounded-lg p-2 mr-3">
                                <UserCheck className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-blue-700">
                                Profil Lulusan
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            <ul className="space-y-3">
                                {profiles?.profil?.length ? (
                                    profiles.profil.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-3 bg-blue-50 px-3 py-2 rounded-lg"
                                        >
                                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                                            <span className="text-gray-700">
                                                {item.content}
                                            </span>
                                        </li>
                                    ))
                                ) : (
                                    <p className="text-gray-500 italic">
                                        Belum ada data.
                                    </p>
                                )}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border">
                        <div className="flex items-center mb-4">
                            <div className="bg-green-600 rounded-lg p-2 mr-3">
                                <Save className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-green-700">
                                Kompetensi Lulusan Program Studi
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            <ul className="space-y-3">
                                {profiles?.kompetensi_prodi?.length ? (
                                    profiles.kompetensi_prodi.map(
                                        (item, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3"
                                            >
                                                <span className="mt-1 w-2 h-2 bg-green-500 rounded-full"></span>
                                                <span className="text-gray-700">
                                                    {item.content}
                                                </span>
                                            </li>
                                        )
                                    )
                                ) : (
                                    <p className="text-gray-500 italic">
                                        Belum ada data.
                                    </p>
                                )}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border">
                        <div className="flex items-center mb-4">
                            <div className="bg-purple-600 rounded-lg p-2 mr-3">
                                <Book className="text-white" size={20} />
                            </div>
                            <h2 className="text-2xl font-bold text-purple-700">
                                Kompetensi Lulusan Universitas
                            </h2>
                        </div>
                        <div className="bg-white rounded-lg p-4 shadow-sm border">
                            <ul className="space-y-3">
                                {profiles?.kompetensi_universitas?.length ? (
                                    profiles.kompetensi_universitas.map(
                                        (item, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3"
                                            >
                                                <span className="mt-1 w-2 h-2 bg-purple-500 rounded-full"></span>
                                                <span className="text-gray-700">
                                                    {item.content}
                                                </span>
                                            </li>
                                        )
                                    )
                                ) : (
                                    <p className="text-gray-500 italic">
                                        Belum ada data.
                                    </p>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                        <div className="bg-white rounded-xl w-full max-w-4xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold">
                                    Edit Profil Lulusan
                                </h3>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    ✕
                                </button>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6 max-h-[70vh] overflow-y-auto pr-2"
                            >
                                {[
                                    {
                                        key: "profil",
                                        title: "PROFIL LULUSAN",
                                        color: "blue",
                                    },
                                    {
                                        key: "kompetensi_prodi",
                                        title: "KOMPETENSI LULUSAN PROGRAM STUDI",
                                        color: "green",
                                    },
                                    {
                                        key: "kompetensi_universitas",
                                        title: "KOMPETENSI LULUSAN UNIVERSITAS",
                                        color: "purple",
                                    },
                                ].map((sec) => (
                                    <div
                                        key={sec.key}
                                        className={`rounded-xl p-4 border bg-${sec.color}-50`}
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <label
                                                className={`text-lg font-semibold text-${sec.color}-700`}
                                            >
                                                {sec.title}
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    addPoint(sec.key)
                                                }
                                                className={`flex items-center gap-1 bg-${sec.color}-600 text-white text-xs px-3 py-2 rounded-lg`}
                                            >
                                                <Plus size={14} /> Tambah
                                            </button>
                                        </div>
                                        <div className="space-y-3">
                                            {state[sec.key].map((val, idx) => (
                                                <div
                                                    key={idx}
                                                    className={`flex items-start gap-3 bg-white p-3 rounded-lg border`}
                                                >
                                                    <span
                                                        className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold bg-${sec.color}-600 mt-1`}
                                                    >
                                                        {idx + 1}
                                                    </span>
                                                    <textarea
                                                        rows={2}
                                                        value={val}
                                                        onChange={(e) =>
                                                            handleChange(
                                                                sec.key,
                                                                idx,
                                                                e.target.value
                                                            )
                                                        }
                                                        className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none`}
                                                        placeholder={`Masukkan item ke-${
                                                            idx + 1
                                                        }...`}
                                                    />
                                                    {state[sec.key].length >
                                                        1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removePoint(
                                                                    sec.key,
                                                                    idx
                                                                )
                                                            }
                                                            className={`w-8 h-8 grid place-content-center text-${sec.color}-700 hover:text-${sec.color}-900`}
                                                        >
                                                            <Trash size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}

                                {errors.form && (
                                    <p className="text-red-600 text-sm">
                                        {errors.form}
                                    </p>
                                )}

                                <div className="flex justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2 rounded-lg border"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        disabled={isProcessing}
                                        className="px-4 py-2 rounded-lg bg-blue-600 text-white flex items-center gap-2"
                                    >
                                        <Save size={16} />
                                        {isProcessing
                                            ? "Menyimpan..."
                                            : "Simpan"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default ProfilLulusan;
