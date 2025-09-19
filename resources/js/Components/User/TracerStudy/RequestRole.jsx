import Modal from "../../Elements/Modal";
import InputField from "../../Elements/InputField";
import { useState } from "react";
import { router } from "@inertiajs/react";

const RequestRole = ({ isOpen, onClose }) => {
    const [nim, setNim] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post(
            "/user/tracerstudy",
            { nim },
            {
                onSuccess: () => {
                    setNim("");
                    onClose();
                },
            }
        );
    };

    return (
        <Modal
            isModalOpen={isOpen}
            onClose={onClose}
            modalStyle="max-w-md h-fit"
        >
            <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-bold">Verifikasi NIM Alumni</h1>
                <p className="text-sm text-gray-500">
                    Masukkan NIM Anda. Sistem akan mengecek status kelulusan di
                    database.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <InputField
                        label="NIM"
                        type="text"
                        id="nim"
                        name="nim"
                        value={nim}
                        onChange={(e) => setNim(e.target.value)}
                        placeholder="Masukkan NIM Anda"
                        required
                    />

                    <InputField
                        label="Fakultas"
                        type="text"
                        id="faculty"
                        name="faculty"
                        value="Ilmu Komputer"
                        disabled={true}
                        className="bg-gray-100"
                    />

                    <InputField
                        label="Program Studi"
                        type="text"
                        id="study_program"
                        name="study_program"
                        value="Sistem Informasi"
                        disabled={true}
                        className="bg-gray-100"
                    />

                    <div className="flex justify-end gap-2 mt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                            Verifikasi
                        </button>
                    </div>
                </form>
            </div>
        </Modal>
    );
};

export default RequestRole;
