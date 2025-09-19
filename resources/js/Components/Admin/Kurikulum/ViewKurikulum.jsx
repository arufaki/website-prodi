import Modal from "../../Elements/Modal";

const ViewKurikulum = ({ isModalOpen, setIsModalOpen, selectedCurriculum }) => {
    if (!selectedCurriculum) return null;

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={`Detail Kurikulum ${selectedCurriculum.nama}`}
            modalStyle="max-w-4xl"
        >
            <div className="p-4">
                <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-2">
                        Informasi Kurikulum
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-gray-600">Nama Kurikulum</p>
                            <p className="font-medium">
                                {selectedCurriculum.nama}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600">Tahun</p>
                            <p className="font-medium">
                                {selectedCurriculum.tahun}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600">Status</p>
                            <p className="font-medium">
                                <span
                                    className={`px-2 py-1 rounded-full text-xs ${
                                        selectedCurriculum.is_active
                                            ? "bg-green-100 text-green-800"
                                            : "bg-red-100 text-red-800"
                                    }`}
                                >
                                    {selectedCurriculum.is_active
                                        ? "Aktif"
                                        : "Tidak Aktif"}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-4">
                        Daftar Mata Kuliah per Semester
                    </h3>
                    <div className="space-y-4">
                        {Object.entries(selectedCurriculum.semesters).map(
                            ([semesterId, semesterData]) => (
                                <div
                                    key={semesterId}
                                    className="border rounded-lg p-4"
                                >
                                    <div className="flex justify-between items-center mb-3">
                                        <h4 className="text-lg font-medium">
                                            {semesterData.nama}
                                        </h4>
                                        <div className="text-sm text-gray-600">
                                            Total SKS:{" "}
                                            {semesterData.courses.reduce(
                                                (total, course) =>
                                                    total +
                                                    (course.course.sks || 0),
                                                0
                                            )}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {semesterData.courses.map(
                                            (courseData) => (
                                                <div
                                                    key={courseData.id}
                                                    className="bg-gray-50 p-3 rounded-lg"
                                                >
                                                    <p className="font-medium">
                                                        {courseData.course.nama}
                                                        {courseData.course
                                                            .is_required && (
                                                            <span className="text-red-500 ml-1">
                                                                *
                                                            </span>
                                                        )}
                                                    </p>
                                                    <p className="text-sm text-gray-600">
                                                        {courseData.course.sks}{" "}
                                                        SKS
                                                    </p>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>

                <div className="mt-4 text-sm text-gray-600">
                    <p>
                        <span className="text-red-500">*</span> Mata kuliah
                        wajib
                    </p>
                </div>
            </div>
        </Modal>
    );
};

export default ViewKurikulum;
