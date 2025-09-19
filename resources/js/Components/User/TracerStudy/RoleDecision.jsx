import { Head } from "@inertiajs/react";
import RequestRole from "./RequestRole";

const RoleDecision = ({
    handleRequestRole,
    isRequestRoleOpen,
    setIsRequestRoleOpen,
}) => {
    return (
        <>
            <Head title="Tracer Study" />
            <div className="h-[calc(100vh-200px)] flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-semibold text-gray-700 mb-4">
                        Anda belum memiliki akses ke Tracer Study
                    </h1>
                    <p className="text-gray-600 mb-4">
                        Verifikasi NIM Anda untuk mendapatkan role alumni secara
                        otomatis.
                    </p>
                    <button
                        onClick={handleRequestRole}
                        className="text-white font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer bg-blue-700 hover:bg-blue-800 focus:ring-blue-300"
                    >
                        Verifikasi NIM Alumni
                    </button>
                </div>
            </div>
            <RequestRole
                isOpen={isRequestRoleOpen}
                onClose={() => {
                    setIsRequestRoleOpen(false);
                }}
            />
        </>
    );
};

export default RoleDecision;
