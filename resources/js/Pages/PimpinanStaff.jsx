import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import Modal from "../Components/Elements/Modal";

const PimpinanStaff = ({ structurals }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStaff, setSelectedStaff] = useState(null);

    const handleCardClick = (staff) => {
        setSelectedStaff(staff);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedStaff(null);
    };

    return (
        <>
            <Head title="Pimpinan & Staff" />
            <div className="min-h-screen bg-gray-50 pb-16">
                <div className="max-w-container mx-auto px-4 py-16 flex flex-col md:flex-row items-center md:items-start gap-10">
                    {/* Kiri: Teks */}
                    <div className="flex-1">
                        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 leading-tight">
                            Tim Pimpinan & Staff Prodi Sistem Informasi
                        </h1>
                        <h2 className="text-lg md:text-xl font-semibold text-blue-700 mb-2">
                            Bersama Membangun Prodi Unggul dan Inovatif
                        </h2>
                        <p className="text-gray-700 mb-6">
                            Program Studi Sistem Informasi UMRI didukung oleh
                            tim pimpinan dan staff yang profesional,
                            berdedikasi, dan berpengalaman di bidangnya. Kami
                            berkomitmen untuk memberikan layanan akademik
                            terbaik, membimbing mahasiswa, serta mendorong
                            inovasi dan kolaborasi demi kemajuan prodi dan
                            lulusan yang unggul.
                        </p>
                        <p className="text-gray-700 mb-6">
                            Setiap anggota tim kami memiliki peran penting dalam
                            memastikan proses pendidikan berjalan lancar, mulai
                            dari pengelolaan administrasi, pengembangan
                            kurikulum, hingga pelayanan kemahasiswaan.
                        </p>
                        <h3 className="font-semibold mb-2">
                            Keunggulan Tim Kami:
                        </h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                            <li>
                                Berpengalaman di bidang Sistem Informasi dan
                                Teknologi.
                            </li>
                            <li>
                                Komitmen tinggi terhadap mutu pendidikan dan
                                pelayanan.
                            </li>
                            <li>
                                Kolaboratif, inovatif, dan adaptif terhadap
                                perkembangan zaman.
                            </li>
                            <li>
                                Siap membimbing dan mendukung mahasiswa menuju
                                prestasi terbaik.
                            </li>
                        </ul>
                    </div>
                    {/* Kanan: Banner Image */}
                    <div className="flex-1 flex justify-center items-center w-full">
                        <img
                            src="/assets/images/dosen/dosen_layout.png"
                            alt="Banner Pimpinan Staff"
                            className="w-full h-64 md:h-96"
                        />
                    </div>
                </div>

                {/* Grid Staff */}
                <div className="max-w-container mx-auto px-4 pb-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900">
                        Staff & Tim Prodi SI UMRI
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {structurals.data.map((staff) => (
                            <div
                                key={staff.id}
                                onClick={() => handleCardClick(staff)}
                                className="bg-white rounded-2xl shadow p-6 flex flex-col h-full border border-gray-100 hover:shadow-lg transition cursor-pointer transform hover:scale-105"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src={`${window.location.origin}/storage/${staff.image}`}
                                        alt={staff.name}
                                        className="w-16 h-16 rounded-full object-cover object-center border-2 border-blue-100 bg-white"
                                    />
                                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                                        {staff.position}
                                    </span>
                                </div>
                                <h3 className="font-bold text-lg mb-1 text-gray-900">
                                    {staff.name}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Modal Detail Staff */}
                <Modal
                    isModalOpen={isModalOpen}
                    onClose={handleCloseModal}
                    modalStyle="max-w-4xl max-h-[90vh]"
                >
                    {selectedStaff && (
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl overflow-hidden">
                            {/* Header dengan Background Gradient */}
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white relative overflow-hidden">
                                <div className="absolute inset-0 bg-black/10"></div>
                                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                                    {/* Foto Profil */}
                                    <div className="relative">
                                        <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm p-2">
                                            <img
                                                src={`${window.location.origin}/storage/${selectedStaff.image}`}
                                                alt={selectedStaff.name}
                                                className="w-full h-full rounded-full object-cover object-center border-4 border-white/30"
                                            />
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white">
                                            {selectedStaff.department}
                                        </div>
                                    </div>

                                    {/* Info Utama */}
                                    <div className="text-center md:text-left flex-1">
                                        <h2 className="text-3xl font-bold mb-2">
                                            {selectedStaff.name}
                                        </h2>
                                        <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 inline-block mb-3">
                                            <span className="text-lg font-semibold">
                                                {selectedStaff.position}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                            <span className="bg-blue-500/30 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                                                📚{" "}
                                                {selectedStaff.last_education}
                                            </span>
                                            <span className="bg-indigo-500/30 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                                                🔬{" "}
                                                {selectedStaff.research_field}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
                            </div>

                            {/* Content Area */}
                            <div className="p-8">
                                {/* Greeting Message */}
                                <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-6 mb-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                                            <span className="text-white text-xl">
                                                💬
                                            </span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                                                Pesan Sambutan
                                            </h3>
                                            <p className="text-gray-700 leading-relaxed text-justify">
                                                {selectedStaff.greeting_message}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Info Cards Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Pendidikan */}
                                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                                                <span className="text-white text-lg">
                                                    🎓
                                                </span>
                                            </div>
                                            <h4 className="text-lg font-bold text-blue-800">
                                                Pendidikan Terakhir
                                            </h4>
                                        </div>
                                        <p className="text-blue-700 font-semibold text-lg">
                                            {selectedStaff.last_education}
                                        </p>
                                    </div>

                                    {/* Bidang Penelitian */}
                                    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-6 border border-indigo-200">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
                                                <span className="text-white text-lg">
                                                    🔬
                                                </span>
                                            </div>
                                            <h4 className="text-lg font-bold text-indigo-800">
                                                Bidang Penelitian
                                            </h4>
                                        </div>
                                        <p className="text-indigo-700 font-semibold text-lg">
                                            {selectedStaff.research_field}
                                        </p>
                                    </div>

                                    {/* Jabatan */}
                                    <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-6 border border-cyan-200">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center">
                                                <span className="text-white text-lg">
                                                    👔
                                                </span>
                                            </div>
                                            <h4 className="text-lg font-bold text-cyan-800">
                                                Jabatan
                                            </h4>
                                        </div>
                                        <p className="text-cyan-700 font-semibold text-lg">
                                            {selectedStaff.position}
                                        </p>
                                    </div>

                                    {/* Departemen */}
                                    <div className="bg-gradient-to-br from-sky-50 to-sky-100 rounded-xl p-6 border border-sky-200">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center">
                                                <span className="text-white text-lg">
                                                    🏢
                                                </span>
                                            </div>
                                            <h4 className="text-lg font-bold text-sky-800">
                                                Departemen
                                            </h4>
                                        </div>
                                        <p className="text-sky-700 font-semibold text-lg">
                                            {selectedStaff.department}
                                        </p>
                                    </div>
                                </div>

                                {/* Call to Action */}
                                <div className="mt-8 text-center">
                                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-6">
                                        <h4 className="text-xl font-bold mb-2">
                                            Mari Berkolaborasi!
                                        </h4>
                                        <p className="text-blue-100">
                                            Jangan ragu untuk menghubungi dan
                                            berdiskusi tentang pengembangan
                                            Program Studi Sistem Informasi UMRI
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </>
    );
};

export default PimpinanStaff;
