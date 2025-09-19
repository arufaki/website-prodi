import { useState } from "react";
import Modal from "../Elements/Modal";

const Ormawa = ({ ormawa }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("Tentang Organisasi");

    return (
        <>
            <div
                className="max-w-xs mx-auto bg-white rounded-lg shadow overflow-hidden group cursor-pointer"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="relative">
                    <img
                        src={`${window.location.origin}/storage/${ormawa.logo}`}
                        alt={ormawa.nama}
                        className="w-full h-40 object-cover"
                    />
                    <span className="absolute left-2 top-2 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded">
                        Ormawa
                    </span>
                </div>
                <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                        {ormawa.nama}
                    </h3>
                    <p className="text-sm text-gray-500 mt-2 max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-40 group-hover:opacity-100 whitespace-pre-line">
                        {ormawa.deskripsi}
                    </p>
                    <div className="flex items-center text-gray-400 text-xs mt-4 space-x-4">
                        <span>EST. {ormawa.est}</span>
                    </div>
                </div>
            </div>

            <Modal
                isModalOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Detail Ormawa"
                modalStyle="max-w-3xl"
            >
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                    {/* Logo & Identitas */}
                    <div className="flex flex-col items-center md:w-1/3 w-full">
                        {ormawa.logo && (
                            <img
                                src={
                                    ormawa.logo.startsWith("https://")
                                        ? ormawa.logo
                                        : `/storage/${ormawa.logo}`
                                }
                                alt={ormawa.nama}
                                className="w-32 h-32 object-cover rounded-full shadow mb-4 border-4 border-primary"
                            />
                        )}
                        <h3 className="text-2xl font-bold text-center mb-1 text-primary">
                            {ormawa.nama}
                        </h3>
                        <div className="text-primary text-base font-semibold mb-2">
                            EST. {ormawa.est}
                        </div>
                    </div>
                    {/* Detail Info */}
                    <div className="flex-1 w-full space-y-4">
                        <div className="bg-gray-50 rounded-lg p-4 shadow">
                            <div className="font-semibold text-primary mb-1">
                                Deskripsi Organisasi
                            </div>
                            <div className="text-gray-700 whitespace-pre-line text-sm">
                                {ormawa.deskripsi}
                            </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 shadow">
                            <div className="font-semibold text-primary mb-1">
                                Visi
                            </div>
                            {ormawa.visi &&
                            ormawa.visi.split(/\r?\n/).length > 1 ? (
                                <ul className="list-disc list-inside text-gray-700 text-sm">
                                    {ormawa.visi
                                        .split(/\r?\n/)
                                        .map(
                                            (v, i) => v && <li key={i}>{v}</li>
                                        )}
                                </ul>
                            ) : (
                                <div className="text-gray-700 text-sm">
                                    {ormawa.visi}
                                </div>
                            )}
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 shadow">
                            <div className="font-semibold text-primary mb-1">
                                Misi
                            </div>
                            {ormawa.misi &&
                            ormawa.misi.split(/\r?\n/).length > 1 ? (
                                <ul className="list-decimal list-inside text-gray-700 text-sm">
                                    {ormawa.misi
                                        .split(/\r?\n/)
                                        .map(
                                            (m, i) => m && <li key={i}>{m}</li>
                                        )}
                                </ul>
                            ) : (
                                <div className="text-gray-700 text-sm">
                                    {ormawa.misi}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default Ormawa;
