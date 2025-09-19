import Modal from "../../Elements/Modal";
import { Calendar, Clock, MapPin, Tag } from "lucide-react";

const ViewAgenda = ({ isModalOpen, setIsModalOpen, agendaData }) => {
    const formatDate = (dateString) => {
        const options = {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        };
        return new Date(dateString).toLocaleDateString("id-ID", options);
    };

    const getStatusLabel = (status) => {
        const statusMap = {
            akan_datang: "Akan Datang",
            sedang_berlangsung: "Sedang Berlangsung",
            selesai: "Selesai",
        };
        return statusMap[status] || status;
    };

    const getStatusColor = (status) => {
        const colorMap = {
            akan_datang: "bg-yellow-100 text-yellow-800 border-yellow-200",
            sedang_berlangsung: "bg-green-100 text-green-800 border-green-200",
            selesai: "bg-gray-100 text-gray-800 border-gray-200",
        };
        return colorMap[status] || "bg-gray-100 text-gray-800";
    };

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            modalStyle="max-w-2xl h-fit"
        >
            {agendaData && (
                <div className="p-6">
                    <div className="flex justify-between items-start mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">
                            {agendaData.judul}
                        </h2>
                        <span
                            className={`px-4 py-1.5 rounded-full text-sm font-medium border ${getStatusColor(
                                agendaData.status
                            )}`}
                        >
                            {getStatusLabel(agendaData.status)}
                        </span>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-gray-50 rounded-lg p-4">
                            <h3 className="font-semibold text-gray-700 mb-2">
                                Deskripsi
                            </h3>
                            <div
                                className="prose prose-sm max-w-none text-gray-600"
                                dangerouslySetInnerHTML={{
                                    __html: agendaData.deskripsi,
                                }}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                                <div className="flex items-center space-x-3 mb-2">
                                    <Calendar className="w-5 h-5 text-blue-600" />
                                    <h3 className="font-semibold text-gray-700">
                                        Tanggal Mulai
                                    </h3>
                                </div>
                                <p className="text-gray-600 ml-8">
                                    {formatDate(agendaData.tanggal_mulai)}
                                </p>
                            </div>

                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                                <div className="flex items-center space-x-3 mb-2">
                                    <Clock className="w-5 h-5 text-blue-600" />
                                    <h3 className="font-semibold text-gray-700">
                                        Tanggal Selesai
                                    </h3>
                                </div>
                                <p className="text-gray-600 ml-8">
                                    {formatDate(agendaData.tanggal_selesai)}
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                            <div className="flex items-center space-x-3 mb-2">
                                <MapPin className="w-5 h-5 text-blue-600" />
                                <h3 className="font-semibold text-gray-700">
                                    Lokasi
                                </h3>
                            </div>
                            <p className="text-gray-600 ml-8">
                                {agendaData.lokasi}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition-colors duration-200"
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            )}
        </Modal>
    );
};

export default ViewAgenda;
