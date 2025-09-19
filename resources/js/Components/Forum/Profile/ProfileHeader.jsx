import React from "react";

const ProfileHeader = ({ user }) => {
    return (
        <div className="relative mb-4 md:mb-6">
            <div
                className="h-24 sm:h-32 md:h-40 w-full rounded-lg md:rounded-xl bg-gray-200 overflow-hidden flex items-center justify-center"
                style={{
                    backgroundImage: "url(https://svgshare.com/i/12uA.svg)",
                    backgroundRepeat: "repeat",
                }}
            >
                {/* Banner pattern */}
            </div>
            <div className="absolute left-4 md:left-10 -bottom-8 md:-bottom-10">
                {!user.avatar ? (
                    <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-white shadow-lg bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-700 font-bold text-3xl md:text-4xl">
                            {user.name
                                ? user.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")
                                      .toUpperCase()
                                : "?"}
                        </span>
                    </div>
                ) : (
                    <img
                        src={user.avatar}
                        alt="avatar"
                        className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-white shadow-lg object-cover bg-gray-100"
                    />
                )}
            </div>
        </div>
    );
};

export default ProfileHeader;
