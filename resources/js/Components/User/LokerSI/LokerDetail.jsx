import {
    MapPin,
    Calendar,
    FileText,
    ArrowUpRight,
    Building2,
} from "lucide-react";
import Modal from "../../Elements/Modal";

const LokerDetail = ({ isModalOpen, onClose, selectedJob }) => {
    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={onClose}
            title="Detail Lowongan"
            modalStyle="max-w-4xl"
        >
            {selectedJob && (
                <div className="space-y-6">
                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                        <div className="flex items-center gap-6">
                            {selectedJob.company_logo ? (
                                <div className="bg-white p-3 rounded-xl shadow-sm">
                                    <img
                                        src={selectedJob.company_logo}
                                        alt="logo perusahaan"
                                        className="w-20 h-20 rounded-lg object-contain"
                                    />
                                </div>
                            ) : (
                                <div className="bg-white p-3 rounded-xl shadow-sm w-20 h-20 flex items-center justify-center">
                                    <Building2 className="w-10 h-10 text-blue-600" />
                                </div>
                            )}
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-1">
                                    {selectedJob.title}
                                </h2>
                                <p className="text-lg text-gray-600">
                                    {selectedJob.company}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                        {selectedJob.employment_type}
                                    </span>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                        {selectedJob.work_location}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Info Grid Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-blue-600" />
                                Informasi Lokasi
                            </h3>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Lokasi
                                    </p>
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

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-blue-600" />
                                Informasi Tambahan
                            </h3>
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
                                        {selectedJob.posted_at
                                            ? new Date(
                                                  selectedJob.posted_at
                                              ).toLocaleDateString("id-ID", {
                                                  day: "numeric",
                                                  month: "long",
                                                  year: "numeric",
                                              })
                                            : "-"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-blue-600" />
                            Deskripsi Pekerjaan
                        </h3>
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
                        <div className="flex justify-end">
                            <a
                                href={selectedJob.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm hover:shadow-md"
                            >
                                <ArrowUpRight className="w-5 h-5" />
                                Lihat Lowongan
                            </a>
                        </div>
                    )}
                </div>
            )}
        </Modal>
    );
};

export default LokerDetail;

