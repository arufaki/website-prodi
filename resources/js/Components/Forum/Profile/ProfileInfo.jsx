import React from "react";
import dayjs from "dayjs";

const ProfileInfo = ({ user, followers, following, className = "" }) => {
    return (
        <div className={`flex flex-col items-center text-center ${className}`}>
            <span className="text-lg font-bold mb-1">{user.name}</span>
            <div className="flex gap-6 text-center mb-2">
                <div>
                    <div className="font-bold text-base">{followers}</div>
                    <div className="text-xs text-gray-500">Pengikut</div>
                </div>
                <div>
                    <div className="font-bold text-base">{following}</div>
                    <div className="text-xs text-gray-500">Mengikuti</div>
                </div>
            </div>
            <div className="text-gray-500 text-sm text-center mb-4">
                {user.bio}
            </div>
        </div>
    );
};

const ProfileDetail = ({ user, className = "" }) => {
    return (
        <div className={`bg-white rounded-xl shadow p-6 ${className}`}>
            <div className="mb-2">
                <div className="text-gray-500 text-xs">Tanggal Bergabung</div>
                <div className="font-bold">
                    {dayjs(user.created_at).format("DD MMMM YYYY")}
                </div>
            </div>
        </div>
    );
};

export { ProfileInfo, ProfileDetail };
