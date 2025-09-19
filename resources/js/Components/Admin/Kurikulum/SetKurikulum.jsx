import Modal from "../../Elements/Modal";
import SelectField from "../../Elements/SelectField";
import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import { Toast } from "../../../utils/toast";

const SetKurikulum = ({
    isModalOpen,
    setIsModalOpen,
    courses,
    curriculums,
    semesters,
    selectedCurriculum,
}) => {
    const [curriculumId, setCurriculumId] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [errors, setErrors] = useState({});

    // State: tiap semester dari props, tiap semester punya array matkul
    const [semesterMatkuls, setSemesterMatkuls] = useState(
        semesters.map((s) => ({ semester_id: s.id, matkuls: [] }))
    );

    // Effect untuk mengisi data saat edit
    useEffect(() => {
        if (selectedCurriculum) {
            setCurriculumId(selectedCurriculum.id);

            // Isi data semester dan matkul
            const newSemesterMatkuls = semesters.map((semester) => {
                const semesterData = selectedCurriculum.semesters[
                    semester.id
                ] || { courses: [] };
                return {
                    semester_id: semester.id,
                    matkuls: semesterData.courses.map((course) => ({
                        course_id: course.course.id,
                    })),
                };
            });

            setSemesterMatkuls(newSemesterMatkuls);
        } else {
            // Reset form jika tidak ada selected curriculum
            setCurriculumId("");
            setSemesterMatkuls(
                semesters.map((s) => ({ semester_id: s.id, matkuls: [] }))
            );
        }
    }, [selectedCurriculum, semesters]);

    // Handler tambah matkul di semester tertentu
    const handleAddMatkul = (semesterIdx) => {
        setSemesterMatkuls((prev) =>
            prev.map((s, idx) =>
                idx === semesterIdx
                    ? {
                          ...s,
                          matkuls: [...s.matkuls, { course_id: null }],
                      }
                    : s
            )
        );
    };

    // Handler hapus matkul di semester tertentu
    const handleRemoveMatkul = (semesterIdx, matkulIdx) => {
        setSemesterMatkuls((prev) =>
            prev.map((s, idx) => {
                if (idx !== semesterIdx) return s;
                const newMatkuls = s.matkuls.filter((_, i) => i !== matkulIdx);
                return {
                    ...s,
                    matkuls: newMatkuls,
                };
            })
        );
    };

    // Handler ubah matkul di semester tertentu
    const handleChangeMatkul = (semesterIdx, matkulIdx, selected) => {
        // Cek apakah mata kuliah sudah dipilih di semester lain
        const isAlreadySelected = semesterMatkuls.some((semester, idx) => {
            if (idx === semesterIdx) return false; // Skip semester yang sedang diedit
            return semester.matkuls.some(
                (matkul) => matkul.course_id === selected?.value
            );
        });

        if (isAlreadySelected) {
            Toast.fire({
                icon: "warning",
                title: "Mata kuliah sudah dipilih",
                text: "Mata kuliah ini sudah dipilih di semester lain",
            });
            return;
        }

        setSemesterMatkuls((prev) =>
            prev.map((s, idx) => {
                if (idx !== semesterIdx) return s;
                const newMatkuls = s.matkuls.map((m, i) =>
                    i === matkulIdx ? { ...m, course_id: selected?.value } : m
                );
                return { ...s, matkuls: newMatkuls };
            })
        );
    };

    // Filter options untuk dropdown mata kuliah
    const getFilteredCourses = (semesterIdx, matkulIdx) => {
        // Ambil semua course_id yang sudah dipilih di semester manapun, kecuali yang sedang diedit
        const selectedIds = semesterMatkuls.flatMap((semester, idx) => {
            if (idx === semesterIdx) {
                // Untuk semester yang sedang diedit, ambil semua course_id kecuali yang sedang diedit
                return semester.matkuls
                    .map((m, i) => (i !== matkulIdx ? m.course_id : null))
                    .filter(Boolean);
            }
            // Untuk semester lain, ambil semua course_id
            return semester.matkuls.map((m) => m.course_id);
        });

        // Filter courses yang belum dipilih
        return courses.filter((c) => !selectedIds.includes(c.id));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Validasi kurikulum harus dipilih
        if (!curriculumId) {
            Toast.fire({
                icon: "warning",
                title: "Pilih kurikulum terlebih dahulu",
            });
            setIsProcessing(false);
            return;
        }

        // Validasi setiap semester harus memiliki minimal 1 mata kuliah
        const emptySemesters = semesterMatkuls.filter(
            (semester) => semester.matkuls.length === 0
        );
        if (emptySemesters.length > 0) {
            const semesterNames = emptySemesters
                .map((semester) => {
                    const semesterData = semesters.find(
                        (s) => s.id === semester.semester_id
                    );
                    return semesterData?.nama;
                })
                .join(", ");

            Toast.fire({
                icon: "warning",
                title: "Semester belum lengkap",
                text: `Semester berikut belum memiliki mata kuliah: ${semesterNames}`,
            });
            setIsProcessing(false);
            return;
        }

        // Siapkan data untuk dikirim
        const data = semesterMatkuls.flatMap((s) =>
            s.matkuls.map((m) => ({
                curriculum_id: curriculumId,
                semester_id: s.semester_id,
                course_id: m.course_id,
            }))
        );

        // Tentukan URL dan data berdasarkan mode edit/tambah
        const url = selectedCurriculum
            ? `/admin/curriculumcourses/${selectedCurriculum.id}`
            : "/admin/curriculumcourses/";

        const formData = selectedCurriculum
            ? { data, _method: "PUT" }
            : { data };

        // Kirim data ke server
        router.post(url, formData, {
            onSuccess: () => {
                Toast.fire({
                    icon: "success",
                    title: selectedCurriculum
                        ? "Data berhasil diupdate"
                        : "Data berhasil disimpan",
                });
                setIsModalOpen(false);
                setCurriculumId("");
                setSemesterMatkuls(
                    semesters.map((s) => ({ semester_id: s.id, matkuls: [] }))
                );
            },
            onError: (errors) => {
                setErrors(errors);
                Toast.fire({
                    icon: "error",
                    title: "Gagal menyimpan data",
                });
            },
            onFinish: () => {
                setIsProcessing(false);
            },
        });
    };

    return (
        <Modal
            isModalOpen={isModalOpen}
            onClose={() => {
                setIsModalOpen(false);
                setCurriculumId("");
                setSemesterMatkuls(
                    semesters.map((s) => ({ semester_id: s.id, matkuls: [] }))
                );
            }}
            title={selectedCurriculum ? "Edit Kurikulum" : "Set Kurikulum"}
            modalStyle="max-w-3xl"
        >
            <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-4 mt-4">
                    <SelectField
                        id="curriculum_id"
                        name="curriculum_id"
                        value={curriculumId}
                        onChange={(selected) => setCurriculumId(selected.value)}
                        error={errors.curriculum_id}
                        options={curriculums.map((curriculum) => ({
                            value: curriculum.id,
                            label: curriculum.nama,
                        }))}
                        placeholder="Pilih Kurikulum"
                        isDisabled={!!selectedCurriculum}
                    />

                    {semesters.map((semester, semesterIdx) => (
                        <div
                            key={semester.id}
                            className="border rounded-lg border-gray-300 p-4"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <div className="text-left font-semibold text-lg">
                                    {semester.nama}
                                </div>
                                <div className="text-right font-semibold text-lg">
                                    Total SKS:{" "}
                                    {semesterMatkuls[
                                        semesterIdx
                                    ]?.matkuls.reduce((total, matkul) => {
                                        const course = courses.find(
                                            (c) => c.id === matkul.course_id
                                        );
                                        return total + (course?.sks || 0);
                                    }, 0)}
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                {semesterMatkuls[semesterIdx]?.matkuls.map(
                                    (matkul, matkulIdx) => {
                                        const filteredCourses =
                                            getFilteredCourses(
                                                semesterIdx,
                                                matkulIdx
                                            );
                                        return (
                                            <div
                                                key={matkulIdx}
                                                className="flex gap-2 items-center justify-center"
                                            >
                                                <SelectField
                                                    id={`matkul_${semesterIdx}_${matkulIdx}`}
                                                    name={`matkul_${semesterIdx}_${matkulIdx}`}
                                                    value={matkul.course_id}
                                                    onChange={(selected) =>
                                                        handleChangeMatkul(
                                                            semesterIdx,
                                                            matkulIdx,
                                                            selected
                                                        )
                                                    }
                                                    options={filteredCourses.map(
                                                        (c) => ({
                                                            value: c.id,
                                                            label: `${c.nama} (${c.sks} SKS)`,
                                                        })
                                                    )}
                                                    placeholder={`Pilih Mata Kuliah...`}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemoveMatkul(
                                                            semesterIdx,
                                                            matkulIdx
                                                        )
                                                    }
                                                    className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 focus:outline-none dark:focus:ring-red-800 cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        );
                                    }
                                )}
                            </div>
                            <div className="flex justify-end mt-2">
                                <button
                                    type="button"
                                    onClick={() => handleAddMatkul(semesterIdx)}
                                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 mt-3 cursor-pointer"
                                >
                                    Tambah Matkul
                                </button>
                            </div>
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800 mt-3 cursor-pointer"
                    >
                        {isProcessing
                            ? "Menyimpan..."
                            : selectedCurriculum
                            ? "Update"
                            : "Simpan"}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default SetKurikulum;
