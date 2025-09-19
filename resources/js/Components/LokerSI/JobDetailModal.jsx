import {
    Building2,
    MapPin,
    Calendar,
    FileText,
    ArrowUpRight,
    ExternalLink,
} from "lucide-react";

import dayjs from "dayjs";
import Modal from "../Elements/Modal";

const JobDetailModal = ({ isModalOpen, onClose, selectedJob }) => {
    if (!selectedJob) return null;

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={onClose}
            title={null}
            modalStyle="max-w-4xl max-h-[90vh] overflow-y-auto"
        >
            <div className="p-4 md:p-6 space-y-6">
                {/* Header Section dengan Gradient Background */}
                <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 rounded-xl p-6 -mx-4 md:-mx-6 -mt-4 md:-mt-6 mb-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                        {/* Company Logo */}
                        <div className="flex-shrink-0">
                            {selectedJob.company_logo ? (
                                <img
                                    src={selectedJob.company_logo}
                                    alt={selectedJob.company}
                                    className="w-20 h-20 rounded-xl object-cover border-2 border-white shadow-sm"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-xl border-2 border-white bg-white shadow-sm flex items-center justify-center">
                                    <Building2 className="w-10 h-10 text-blue-600" />
                                </div>
                            )}
                        </div>

                        {/* Job Info */}
                        <div className="flex-grow">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                    {selectedJob.title}
                                </h2>
                                <span className="px-3 py-1 bg-white/80 backdrop-blur-sm text-blue-700 rounded-full text-sm font-medium border border-blue-100 w-fit">
                                    {selectedJob.category.replace("_", " ")}
                                </span>
                            </div>
                            <h3 className="text-lg text-gray-700 mb-3">
                                {selectedJob.company}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-white/80 backdrop-blur-sm text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                                    {selectedJob.employment_type}
                                </span>
                                <span className="px-3 py-1 bg-white/80 backdrop-blur-sm text-green-700 rounded-full text-sm font-medium border border-green-100">
                                    {selectedJob.work_location}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Location Info */}
                    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            <h3 className="text-lg font-semibold text-gray-800">
                                Informasi Lokasi
                            </h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">Lokasi</p>
                                <p className="font-medium text-gray-800">
                                    {selectedJob.location}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">
                                    Tipe Lokasi Kerja
                                </p>
                                <p className="font-medium text-gray-800">
                                    {selectedJob.work_location}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Additional Info */}
                    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            <h3 className="text-lg font-semibold text-gray-800">
                                Informasi Tambahan
                            </h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Kategori
                                </p>
                                <p className="font-medium text-gray-800 capitalize">
                                    {selectedJob.category.replace("_", " ")}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">
                                    Tanggal Diposting
                                </p>
                                <p className="font-medium text-gray-800">
                                    {dayjs(selectedJob.posted_at).format(
                                        "D MMMM YYYY"
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description Section */}
                <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <h3 className="text-lg font-semibold text-gray-800">
                            Deskripsi Pekerjaan
                        </h3>
                    </div>
                    <div
                        className="prose prose-blue max-w-none 
                                prose-headings:text-gray-800 
                                prose-p:text-gray-600 
                                prose-ul:text-gray-600 
                                prose-li:text-gray-600 
                                prose-ol:text-gray-600
                                prose-headings:font-semibold 
                                prose-h3:text-lg 
                                prose-h4:text-base
                                prose-ol:!list-decimal
                                prose-ol:!pl-6
                                prose-ol:space-y-1
                                prose-ul:!list-disc
                                prose-ul:!pl-6
                                prose-ul:space-y-1
                                prose-li:!marker:text-blue-600
                                prose-strong:text-gray-800
                                prose-strong:font-semibold
                                [&>ol]:!list-decimal
                                [&>ol]:!pl-6
                                [&>ol>li]:!list-decimal
                                [&>ol>li]:!pl-6
                                [&>ol>li]:!marker:text-blue-600
                                [&>ul]:!list-disc
                                [&>ul]:!pl-6
                                [&>ul>li]:!list-disc
                                [&>ul>li]:!pl-6
                                [&>ul>li]:!marker:text-blue-600"
                        dangerouslySetInnerHTML={{
                            __html: selectedJob.description,
                        }}
                    />
                </div>

                {/* Action Button */}
                {selectedJob.link && (
                    <div className="flex justify-end pt-4 border-t border-gray-100">
                        <a
                            href={selectedJob.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm hover:shadow-md"
                        >
                            <ExternalLink className="w-5 h-5" />
                            Lamar Sekarang
                        </a>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default JobDetailModal;
