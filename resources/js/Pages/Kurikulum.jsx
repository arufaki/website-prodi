import { Head } from "@inertiajs/react";
import { CircleAlert } from "lucide-react";
import Parallax from "../Components/Elements/Parallax";
import radius from "/public/assets/images/banner/radius.webp";
import hat from "/public/assets/images/icons/hat.png";
import BlueBanner from "../Components/Sambutan/BlueBanner";
import ProfileCards from "../Components/Sambutan/ProfileCards";

const Kurikulum = ({ curriculumCourses }) => {
    console.log(curriculumCourses);
    return (
        <>
            <Head title="Kurikulum" />
            <div className="min-h-screen bg-gray-50">
                <Parallax
                    img={radius}
                    title={Object.values(curriculumCourses)[0].nama}
                    subtitle="PROGRAM STUDI SISTEM INFORMASI"
                />

                <div className="container mx-auto flex flex-col md:flex-row md:gap-10 justify-between py-10 md:py-22 px-5 md:px-0">
                    {/* SEMESTER GANJIL */}
                    <div className="md:flex-1/2 text-center">
                        <h1 className="text-xl md:text-2xl font-bold md:mb-10 mb-5">
                            Semester Ganjil
                        </h1>
                        <div className="md:border-l-1 md:border-[#ececec] md:pl-10">
                            {(() => {
                                const curriculum =
                                    Object.values(curriculumCourses)[0];
                                // Urutkan semester berdasarkan angka di nama
                                const semesters = Object.values(
                                    curriculum.semesters
                                )
                                    .sort((a, b) => {
                                        const getNum = (s) =>
                                            parseInt(
                                                s.nama.replace(/[^0-9]/g, ""),
                                                10
                                            );
                                        return getNum(a) - getNum(b);
                                    })
                                    .filter(
                                        (s) =>
                                            parseInt(
                                                s.nama.replace(/[^0-9]/g, ""),
                                                10
                                            ) %
                                                2 ===
                                            1
                                    );
                                // Jika kurang dari 4, tambahkan slot kosong
                                const slot = 4;
                                return [
                                    ...semesters.map((semester, index) => (
                                        <div
                                            className="flex flex-row items-start gap-4 md:gap-8 mb-10"
                                            key={semester.id}
                                        >
                                            <img
                                                src={hat}
                                                alt="hat-graduation"
                                                className="bg-[#507CE6] w-[34px] md:w-[50px] p-1 md:p-2 rounded-full"
                                            />
                                            <div className="flex flex-col items-start md:pt-3 pb-3 border-b-1 border-[#ececec]">
                                                <p className="text-sm">
                                                    {semester.nama}
                                                </p>
                                                {/* TABEL MATA KULIAH */}
                                                {(() => {
                                                    const isSemester8 =
                                                        /8/.test(semester.nama);
                                                    const totalSKS =
                                                        semester.courses.reduce(
                                                            (sum, course) =>
                                                                sum +
                                                                (course.course
                                                                    .sks || 0),
                                                            0
                                                        );
                                                    const rowCount = 8;
                                                    return (
                                                        <div className="relative overflow-x-auto sm:rounded-lg w-full">
                                                            <table
                                                                className="min-w-full w-full table-fixed border border-gray-100 bg-white text-xs md:text-sm"
                                                                style={
                                                                    isSemester8
                                                                        ? {}
                                                                        : {
                                                                              minHeight:
                                                                                  "340px",
                                                                          }
                                                                }
                                                            >
                                                                <colgroup>
                                                                    <col
                                                                        style={{
                                                                            width: "5%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "20%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "45%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "15%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "15%",
                                                                        }}
                                                                    />
                                                                </colgroup>
                                                                <thead className="bg-gray-100">
                                                                    <tr>
                                                                        <th className="border border-gray-100 px-2 py-1 text-left">
                                                                            #
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-left">
                                                                            Kode
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-left">
                                                                            Nama
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-center">
                                                                            SKS
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-center">
                                                                            Prasyarat
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {semester.courses.map(
                                                                        (
                                                                            course,
                                                                            idx
                                                                        ) => (
                                                                            <tr
                                                                                key={
                                                                                    course.id
                                                                                }
                                                                            >
                                                                                <td className="border border-gray-100 px-2 py-1 text-left">
                                                                                    {idx +
                                                                                        1}
                                                                                </td>
                                                                                <td className="border border-gray-100 px-2 py-1 text-blue-700 underline text-left">
                                                                                    {
                                                                                        course
                                                                                            .course
                                                                                            .kode
                                                                                    }
                                                                                </td>
                                                                                <td className="border border-gray-100 px-2 py-1 text-left">
                                                                                    {
                                                                                        course
                                                                                            .course
                                                                                            .nama
                                                                                    }
                                                                                </td>

                                                                                <td className="border border-gray-100 px-2 py-1 text-center">
                                                                                    {
                                                                                        course
                                                                                            .course
                                                                                            .sks
                                                                                    }
                                                                                    {course
                                                                                        .course
                                                                                        .is_required ==
                                                                                        1 && (
                                                                                        <span className="text-red-500 font-bold ml-1">
                                                                                            *
                                                                                        </span>
                                                                                    )}
                                                                                </td>
                                                                                <td className="border border-gray-100 px-2 py-1 text-center">
                                                                                    <div className="relative group flex justify-center">
                                                                                        <CircleAlert className="cursor-pointer text-blue-700" />
                                                                                        <div className="absolute left-[-76px] -translate-x-1/2 mt-8 hidden group-hover:block z-100">
                                                                                            <div className="bg-white text-gray-800 text-sm rounded-lg px-6 py-3 min-w-64 max-w-md shadow-xl border border-gray-200">
                                                                                                <div className="text-xs font-semibold mb-3 text-gray-600 uppercase tracking-wide">
                                                                                                    Prasyarat
                                                                                                </div>
                                                                                                {course.prerequisites &&
                                                                                                course
                                                                                                    .prerequisites
                                                                                                    .length >
                                                                                                    0 ? (
                                                                                                    <div className="space-y-2">
                                                                                                        {course.prerequisites
                                                                                                            .filter(
                                                                                                                (
                                                                                                                    p
                                                                                                                ) =>
                                                                                                                    p
                                                                                                                        ?.prerequisite_course
                                                                                                                        ?.nama
                                                                                                            )
                                                                                                            .map(
                                                                                                                (
                                                                                                                    p,
                                                                                                                    index
                                                                                                                ) => (
                                                                                                                    <div
                                                                                                                        key={
                                                                                                                            index
                                                                                                                        }
                                                                                                                        className="bg-blue-50 text-blue-800 px-3 py-2 rounded-md border border-blue-200"
                                                                                                                    >
                                                                                                                        <div className="font-medium text-xs">
                                                                                                                            {
                                                                                                                                p
                                                                                                                                    .prerequisite_course
                                                                                                                                    .nama
                                                                                                                            }
                                                                                                                        </div>
                                                                                                                        <div className="text-xs text-blue-600 mt-1">
                                                                                                                            {
                                                                                                                                p
                                                                                                                                    .prerequisite_course
                                                                                                                                    .kode
                                                                                                                            }
                                                                                                                        </div>
                                                                                                                    </div>
                                                                                                                )
                                                                                                            )}
                                                                                                    </div>
                                                                                                ) : (
                                                                                                    <div className="text-gray-500 italic text-xs">
                                                                                                        Tidak
                                                                                                        ada
                                                                                                        prasyarat
                                                                                                    </div>
                                                                                                )}
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        )
                                                                    )}
                                                                    {/* Baris kosong jika kurang dari 8, kecuali semester 8 */}
                                                                    {!isSemester8 &&
                                                                        Array.from(
                                                                            {
                                                                                length:
                                                                                    rowCount -
                                                                                    semester
                                                                                        .courses
                                                                                        .length,
                                                                            }
                                                                        ).map(
                                                                            (
                                                                                _,
                                                                                i
                                                                            ) => (
                                                                                <tr
                                                                                    key={
                                                                                        "empty-" +
                                                                                        i
                                                                                    }
                                                                                >
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                </tr>
                                                                            )
                                                                        )}
                                                                </tbody>
                                                                <tfoot>
                                                                    <tr>
                                                                        <td
                                                                            className="border border-gray-100 px-2 py-1 font-bold text-right"
                                                                            colSpan={
                                                                                4
                                                                            }
                                                                        >
                                                                            Total:
                                                                        </td>
                                                                        <td className="border border-gray-100 px-2 py-1 font-bold text-center">
                                                                            {
                                                                                totalSKS
                                                                            }
                                                                        </td>
                                                                    </tr>
                                                                </tfoot>
                                                            </table>
                                                            {/* Noted di bawah tabel */}
                                                            <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                                                                <span className="text-red-500 font-bold">
                                                                    *
                                                                </span>
                                                                Mata kuliah
                                                                wajib
                                                            </div>
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                    )),
                                    ...Array.from({
                                        length: slot - semesters.length,
                                    }).map((_, i) => (
                                        <div
                                            className="flex flex-row items-start gap-4 md:gap-8 mb-10"
                                            key={"empty-ganjil-" + i}
                                        >
                                            <img
                                                src={hat}
                                                alt="hat-graduation"
                                                className="bg-[#507CE6] w-[34px] md:w-[50px] p-1 md:p-2 rounded-full"
                                            />
                                            <div className="flex flex-col items-start md:pt-3 pb-3 border-b-1 border-[#ececec]">
                                                <div className="min-h-[370px] w-full" />
                                            </div>
                                        </div>
                                    )),
                                ];
                            })()}
                        </div>
                    </div>
                    {/* SEMESTER GENAP */}
                    <div className="md:flex-1/2 text-center">
                        <h1 className="text-xl md:text-2xl font-bold md:mb-10 mb-5">
                            Semester Genap
                        </h1>
                        <div className="md:border-l-1 md:border-[#ececec] md:pl-10">
                            {(() => {
                                const curriculum =
                                    Object.values(curriculumCourses)[0];
                                // Urutkan semester berdasarkan angka di nama
                                const semesters = Object.values(
                                    curriculum.semesters
                                )
                                    .sort((a, b) => {
                                        const getNum = (s) =>
                                            parseInt(
                                                s.nama.replace(/[^0-9]/g, ""),
                                                10
                                            );
                                        return getNum(a) - getNum(b);
                                    })
                                    .filter(
                                        (s) =>
                                            parseInt(
                                                s.nama.replace(/[^0-9]/g, ""),
                                                10
                                            ) %
                                                2 ===
                                            0
                                    );
                                const slot = 4;
                                return [
                                    ...semesters.map((semester, index) => (
                                        <div
                                            className="flex flex-row items-start gap-4 md:gap-8 mb-10"
                                            key={semester.id}
                                        >
                                            <img
                                                src={hat}
                                                alt="hat-graduation"
                                                className="bg-[#507CE6] w-[34px] md:w-[50px] p-1 md:p-2 rounded-full"
                                            />
                                            <div className="flex flex-col items-start md:pt-3 pb-3 border-b-1 border-[#ececec]">
                                                <p className="text-sm">
                                                    {semester.nama}
                                                </p>
                                                {/* TABEL MATA KULIAH */}
                                                {(() => {
                                                    const isSemester8 =
                                                        /8/.test(semester.nama);
                                                    const totalSKS =
                                                        semester.courses.reduce(
                                                            (sum, course) =>
                                                                sum +
                                                                (course.course
                                                                    .sks || 0),
                                                            0
                                                        );
                                                    const rowCount = 8;
                                                    return (
                                                        <div className="relative overflow-x-auto sm:rounded-lg w-full">
                                                            <table
                                                                className="min-w-full w-full table-fixed border border-gray-100 bg-white text-xs md:text-sm"
                                                                style={
                                                                    isSemester8
                                                                        ? {}
                                                                        : {
                                                                              minHeight:
                                                                                  "340px",
                                                                          }
                                                                }
                                                            >
                                                                <colgroup>
                                                                    <col
                                                                        style={{
                                                                            width: "5%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "20%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "45%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "15%",
                                                                        }}
                                                                    />
                                                                    <col
                                                                        style={{
                                                                            width: "15%",
                                                                        }}
                                                                    />
                                                                </colgroup>
                                                                <thead className="bg-gray-100">
                                                                    <tr>
                                                                        <th className="border border-gray-100 px-2 py-1 text-left">
                                                                            #
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-left">
                                                                            Kode
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-left">
                                                                            Nama
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-center">
                                                                            SKS
                                                                        </th>
                                                                        <th className="border border-gray-100 px-2 py-1 text-center">
                                                                            Prasyarat
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {semester.courses.map(
                                                                        (
                                                                            course,
                                                                            idx
                                                                        ) => (
                                                                            <tr
                                                                                key={
                                                                                    course.id
                                                                                }
                                                                            >
                                                                                <td className="border border-gray-100 px-2 py-1 text-left">
                                                                                    {idx +
                                                                                        1}
                                                                                </td>
                                                                                <td className="border border-gray-100 px-2 py-1 text-blue-700 underline text-left">
                                                                                    {
                                                                                        course
                                                                                            .course
                                                                                            .kode
                                                                                    }
                                                                                </td>
                                                                                <td className="border border-gray-100 px-2 py-1 text-left">
                                                                                    {
                                                                                        course
                                                                                            .course
                                                                                            .nama
                                                                                    }
                                                                                </td>

                                                                                <td className="border border-gray-100 px-2 py-1 text-center">
                                                                                    {
                                                                                        course
                                                                                            .course
                                                                                            .sks
                                                                                    }
                                                                                    {course
                                                                                        .course
                                                                                        .is_required ==
                                                                                        1 && (
                                                                                        <span className="text-red-500 font-bold ml-1">
                                                                                            *
                                                                                        </span>
                                                                                    )}
                                                                                </td>
                                                                                <td className="border border-gray-100 px-2 py-1 text-center">
                                                                                    <div className="relative group flex justify-center">
                                                                                        <CircleAlert className="cursor-pointer text-blue-700" />
                                                                                        <div className="absolute left-[-76px] -translate-x-1/2 mt-8 hidden group-hover:block z-50">
                                                                                            <div className="bg-white text-gray-800 text-sm rounded-lg px-6 py-3 min-w-64 max-w-md shadow-xl border border-gray-200">
                                                                                                <div className="text-xs font-semibold mb-3 text-gray-600 uppercase tracking-wide">
                                                                                                    Prasyarat
                                                                                                </div>
                                                                                                {course.prerequisites &&
                                                                                                course
                                                                                                    .prerequisites
                                                                                                    .length >
                                                                                                    0 ? (
                                                                                                    <div className="space-y-2">
                                                                                                        {course.prerequisites
                                                                                                            .filter(
                                                                                                                (
                                                                                                                    p
                                                                                                                ) =>
                                                                                                                    p
                                                                                                                        ?.prerequisite_course
                                                                                                                        ?.nama
                                                                                                            )
                                                                                                            .map(
                                                                                                                (
                                                                                                                    p,
                                                                                                                    index
                                                                                                                ) => (
                                                                                                                    <div
                                                                                                                        key={
                                                                                                                            index
                                                                                                                        }
                                                                                                                        className="bg-blue-50 text-blue-800 px-3 py-2 rounded-md border border-blue-200"
                                                                                                                    >
                                                                                                                        <div className="font-medium text-xs">
                                                                                                                            {
                                                                                                                                p
                                                                                                                                    .prerequisite_course
                                                                                                                                    .nama
                                                                                                                            }
                                                                                                                        </div>
                                                                                                                        <div className="text-xs text-blue-600 mt-1">
                                                                                                                            {
                                                                                                                                p
                                                                                                                                    .prerequisite_course
                                                                                                                                    .kode
                                                                                                                            }
                                                                                                                        </div>
                                                                                                                    </div>
                                                                                                                )
                                                                                                            )}
                                                                                                    </div>
                                                                                                ) : (
                                                                                                    <div className="text-gray-500 italic text-xs">
                                                                                                        Tidak
                                                                                                        ada
                                                                                                        prasyarat
                                                                                                    </div>
                                                                                                )}
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        )
                                                                    )}
                                                                    {/* Baris kosong jika kurang dari 8, kecuali semester 8 */}
                                                                    {!isSemester8 &&
                                                                        Array.from(
                                                                            {
                                                                                length:
                                                                                    rowCount -
                                                                                    semester
                                                                                        .courses
                                                                                        .length,
                                                                            }
                                                                        ).map(
                                                                            (
                                                                                _,
                                                                                i
                                                                            ) => (
                                                                                <tr
                                                                                    key={
                                                                                        "empty-" +
                                                                                        i
                                                                                    }
                                                                                >
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                    <td className="border border-gray-100 px-2 py-1">
                                                                                        &nbsp;
                                                                                    </td>
                                                                                </tr>
                                                                            )
                                                                        )}
                                                                </tbody>
                                                                <tfoot>
                                                                    <tr>
                                                                        <td
                                                                            className="border border-gray-100 px-2 py-1 font-bold text-right"
                                                                            colSpan={
                                                                                4
                                                                            }
                                                                        >
                                                                            Total:
                                                                        </td>
                                                                        <td className="border border-gray-100 px-2 py-1 font-bold text-center">
                                                                            {
                                                                                totalSKS
                                                                            }
                                                                        </td>
                                                                    </tr>
                                                                </tfoot>
                                                            </table>
                                                            {/* Noted di bawah tabel */}
                                                            <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                                                                <span className="text-red-500 font-bold">
                                                                    *
                                                                </span>
                                                                Mata kuliah
                                                                wajib
                                                            </div>
                                                        </div>
                                                    );
                                                })()}
                                            </div>
                                        </div>
                                    )),
                                    ...Array.from({
                                        length: slot - semesters.length,
                                    }).map((_, i) => (
                                        <div
                                            className="flex flex-row items-start gap-4 md:gap-8 mb-10"
                                            key={"empty-genap-" + i}
                                        >
                                            <img
                                                src={hat}
                                                alt="hat-graduation"
                                                className="bg-[#507CE6] w-[34px] md:w-[50px] p-1 md:p-2 rounded-full"
                                            />
                                            <div className="flex flex-col items-start md:pt-3 pb-3 border-b-1 border-[#ececec]">
                                                <div className="min-h-[370px] w-full" />
                                            </div>
                                        </div>
                                    )),
                                ];
                            })()}
                        </div>
                    </div>
                </div>
                <div className="container mx-auto">
                    <BlueBanner
                        title="Cari Info Akademik & Layanan?"
                        description="Temukan pengumuman penting, layanan kampus, dan informasi akademik terbaru untuk mahasiswa Sistem Informasi UMRI."
                        buttons={[
                            {
                                text: "Pengumuman Akademik",
                                href: "/pengumuman",
                                variant: "primary",
                                icon: true,
                            },
                            {
                                text: "Agenda",
                                href: "/agenda",
                                variant: "secondary",
                                icon: false,
                            },
                        ]}
                    />

                    <ProfileCards
                        sectionTitle="Jelajahi Fitur Lainnya di Sistem Informasi UMRI"
                        cards={[
                            {
                                title: "Pengumuman Akademik",
                                description:
                                    "Informasi terbaru seputar pengumuman akademik, jadwal penting, dan info kampus untuk mahasiswa SI UMRI.",
                                link: "/pengumuman",
                            },
                            {
                                title: "Profil Lulusan",
                                description:
                                    "Kenali profil lulusan, kompetensi, dan peluang karir alumni Program Studi Sistem Informasi UMRI.",
                                link: "/profil-lulusan",
                            },
                            {
                                title: "Visi & Misi",
                                description:
                                    "Pelajari visi, misi, dan tujuan Program Studi Sistem Informasi Universitas Muhammadiyah Riau.",
                                link: "/visi-misi",
                            },
                        ]}
                    />
                </div>
            </div>
        </>
    );
};

export default Kurikulum;
