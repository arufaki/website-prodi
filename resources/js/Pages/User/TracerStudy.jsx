import { Head, router } from "@inertiajs/react";
import { Eye } from "react-feather";
import AnswerHistory from "../../Components/User/TracerStudy/AnswerHistory";
import { useState, useEffect } from "react";
import { Toast } from "../../utils/toast";
import RoleDecision from "../../Components/User/TracerStudy/RoleDecision";
import RequestAccount from "../../Components/User/TracerStudy/RequestAccount";

const TracerStudy = ({
    answerDescriptions,
    flash,
    auth,
    alumniRequestRole,
    accountRequest,
}) => {
    const [showHistory, setShowHistory] = useState(false);
    const [selectedHistory, setSelectedHistory] = useState(null);
    const [statusSelected, setStatusSelected] = useState(null);
    const [isRequestRoleOpen, setIsRequestRoleOpen] = useState(false);
    const [isRequestAccountOpen, setIsRequestAccountOpen] = useState(false);

    useEffect(() => {
        if (flash?.toast_warning) {
            Toast.fire({
                icon: "warning",
                title: flash.toast_warning,
            });
        }
    }, [flash]);

    const onView = (description) => {
        const historyData = {
            submissions: description.answer_submissions,
            description: {
                decline_reason: description.decline_reason,
                is_approved: description.is_approved,
                is_declined: description.is_declined,
            },
        };

        setSelectedHistory(historyData);
        setStatusSelected(
            description.is_declined
                ? "declined"
                : description.is_approved
                ? "approved"
                : "pending"
        );
        setShowHistory(true);
    };

    const handleClose = () => {
        setShowHistory(false);
        setSelectedHistory(null);
        setStatusSelected(null);
    };

    // Check if user has alumni/employer role
    const hasRole = auth.user.roles.some(
        (role) => role.name === "alumni" || role.name === "employer"
    );

    const handleRequestRole = () => {
        setIsRequestRoleOpen(true);
    };

    if (!hasRole) {
        return (
            <RoleDecision
                alumniRequestRole={alumniRequestRole}
                handleRequestRole={handleRequestRole}
                isRequestRoleOpen={isRequestRoleOpen}
                setIsRequestRoleOpen={setIsRequestRoleOpen}
            />
        );
    }

    return (
        <>
            <Head title="Tracer Study" />

            <div className="p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Tracer Study</h1>
                    <div>
                        {auth.user.roles.includes("employer") && (
                            <button
                                onClick={() => setIsRequestAccountOpen(true)}
                                className="text-white font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer bg-green-700 hover:bg-green-800 focus:ring-green-300"
                            >
                                Request Akun Perusahaan
                            </button>
                        )}

                        <button
                            onClick={() => router.visit("/tracerstudy/form")}
                            className="text-white font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 mt-3 cursor-pointer bg-blue-700 hover:bg-blue-800 focus:ring-blue-300"
                        >
                            Isi Tracer Study
                        </button>
                    </div>
                </div>

                <table className="w-full text-sm text-left text-gray-700 border border-gray-100 mt-6">
                    <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                        <tr>
                            <th className="px-6 py-3">Tipe Responden</th>
                            <th className="px-6 py-3">Waktu Catat</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {answerDescriptions?.length > 0 ? (
                            answerDescriptions.map((description, index) => (
                                <tr
                                    key={index}
                                    className="bg-white border-b border-gray-100 text-center"
                                >
                                    <td className="px-6 py-4">
                                        {description.package?.respondent_type ||
                                            "-"}
                                    </td>
                                    <td className="px-6 py-4">
                                        {new Date(
                                            description.created_at
                                        ).toLocaleDateString("id-ID", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "numeric",
                                        })}{" "}
                                        -{" "}
                                        {new Date(
                                            description.created_at
                                        ).toLocaleTimeString("id-ID", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}{" "}
                                        WIB
                                    </td>

                                    <td className="px-6 py-4">
                                        {description.is_approved ? (
                                            <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
                                                Disetujui
                                            </span>
                                        ) : description.is_declined ? (
                                            <span className="inline-block bg-red-100 text-red-700 text-sm font-medium px-3 py-1 rounded-full">
                                                Ditolak
                                            </span>
                                        ) : (
                                            <span className="inline-block bg-yellow-100 text-yellow-700 text-sm font-medium px-3 py-1 rounded-full">
                                                Menunggu
                                            </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 flex justify-center space-x-3">
                                        <button
                                            className="text-green-600 hover:underline cursor-pointer"
                                            onClick={() => onView(description)}
                                        >
                                            <Eye />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="text-center p-4">
                                    Tidak ada data tracer ditemukan.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <AnswerHistory
                    isOpen={showHistory}
                    onClose={handleClose}
                    selectHistory={selectedHistory}
                    status={statusSelected}
                />

                <RequestAccount
                    isRequestAccountOpen={isRequestAccountOpen}
                    setIsRequestAccountOpen={setIsRequestAccountOpen}
                    accountRequest={accountRequest}
                />
            </div>
        </>
    );
};

export default TracerStudy;
