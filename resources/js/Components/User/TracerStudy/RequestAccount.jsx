import Modal from "../../Elements/Modal";
import InputField from "../../Elements/InputField";
import { useState } from "react";
import { router } from "@inertiajs/react";
import { toast } from "sonner";

const RequestAccount = ({
    isRequestAccountOpen,
    setIsRequestAccountOpen,
    accountRequest,
}) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const copyToClipboard = (text, type) => {
        navigator.clipboard
            .writeText(text)
            .then(() => {
                toast.success(`${type} berhasil di-copy!`);
            })
            .catch(() => {
                toast.error(`Gagal copy ${type}`);
            });
    };

    const handleRequestAccount = (e) => {
        e.preventDefault();

        router.post("/request-account", formData, {
            onSuccess: () => {
                setIsRequestAccountOpen(false);
                setFormData({ name: "", email: "" });
                toast.success("Request akun perusahaan berhasil dikirim.");
            },
            onError: (errors) => {
                console.log("Error:", errors);
            },
        });
    };

    // Jika sudah pernah request, tampilkan data akun
    if (accountRequest) {
        return (
            <Modal
                isModalOpen={isRequestAccountOpen}
                onClose={() => setIsRequestAccountOpen(false)}
                modalStyle="max-w-3xl h-fit"
            >
                <div className="p-6">
                    <h1 className="text-2xl font-bold mb-6">
                        Data Akun Perusahaan
                    </h1>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                        <div className="flex items-center mb-2">
                            <svg
                                className="w-5 h-5 text-green-600 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span className="text-green-800 font-medium">
                                Akun perusahaan sudah dibuat!
                            </span>
                        </div>
                        <p className="text-green-700 text-sm">
                            Gunakan kredensial di bawah ini untuk login sebagai
                            perusahaan.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nama Perusahaan
                            </label>
                            <div className="flex items-center justify-between">
                                <div className="text-gray-900 font-medium">
                                    {accountRequest.requested.name}
                                </div>
                                <button
                                    onClick={() =>
                                        copyToClipboard(
                                            accountRequest.requested.name,
                                            "Nama Perusahaan"
                                        )
                                    }
                                    className="ml-3 p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Copy nama perusahaan"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Login
                            </label>
                            <div className="flex items-center justify-between">
                                <div className="text-gray-900 font-medium">
                                    {accountRequest.requested.email}
                                </div>
                                <button
                                    onClick={() =>
                                        copyToClipboard(
                                            accountRequest.requested.email,
                                            "Email"
                                        )
                                    }
                                    className="ml-3 p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Copy email"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password Default
                            </label>
                            <div className="flex items-center justify-between">
                                <div className="text-gray-900 font-medium">
                                    123123
                                </div>
                                <button
                                    onClick={() =>
                                        copyToClipboard("123123", "Password")
                                    }
                                    className="ml-3 p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Copy password"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className="flex items-start">
                                <svg
                                    className="w-5 h-5 text-blue-600 mt-0.5 mr-2"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <div>
                                    <p className="text-blue-800 text-sm font-medium">
                                        Informasi Penting:
                                    </p>
                                    <p className="text-blue-700 text-sm mt-1">
                                        Silakan login menggunakan kredensial di
                                        atas. Disarankan untuk mengganti
                                        password setelah login pertama kali.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="text-xs text-gray-500">
                            <p>
                                Dibuat pada:{" "}
                                {new Date(
                                    accountRequest.created_at
                                ).toLocaleDateString("id-ID", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}{" "}
                                WIB
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end mt-6">
                        <button
                            type="button"
                            onClick={() => setIsRequestAccountOpen(false)}
                            className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            </Modal>
        );
    }

    // Jika belum pernah request, tampilkan form
    return (
        <Modal
            isModalOpen={isRequestAccountOpen}
            onClose={() => setIsRequestAccountOpen(false)}
            modalStyle="max-w-3xl h-fit"
        >
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-6">
                    Request Akun Perusahaan
                </h1>
                <form onSubmit={handleRequestAccount}>
                    <div className="mb-4">
                        <InputField
                            label="Nama Perusahaan"
                            name="name"
                            type="text"
                            placeholder="Masukkan nama perusahaan"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <InputField
                            label="Email Perusahaan"
                            name="email"
                            type="email"
                            placeholder="Masukkan email perusahaan"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={() => setIsRequestAccountOpen(false)}
                            className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Kirim Request
                        </button>
                    </div>
                </form>
            </div>
        </Modal>
    );
};

export default RequestAccount;
