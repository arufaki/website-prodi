import React from "react";

const ProfileTabs = ({ activeTab, onTabChange, sort, onSortChange }) => {
    return (
        <>
            {/* Tab Navigation */}
            <div className="border-b border-gray-200 flex gap-4 md:gap-8 mt-2 mb-4 px-4 pt-4">
                {["thread", "post"].map((tab) => (
                    <button
                        key={tab}
                        className={`pb-2 text-sm font-semibold capitalize border-b-2 transition-colors duration-150 ${
                            activeTab === tab
                                ? "border-blue-500 text-blue-600"
                                : "border-transparent text-gray-500 hover:text-blue-500"
                        }`}
                        onClick={() => onTabChange(tab)}
                    >
                        {tab === "post" ? "Post" : "Thread"}
                    </button>
                ))}
            </div>

            {/* Sort Control */}
            <div className="flex items-center gap-2 mb-4 px-4 overflow-x-auto pb-2">
                <span className="text-sm text-gray-500 whitespace-nowrap">
                    Urutan
                </span>
                <div className="flex gap-2">
                    <button
                        className={`px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap ${
                            sort === "terbaru"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-gray-100 text-gray-500"
                        }`}
                        onClick={() => onSortChange("terbaru")}
                    >
                        Terbaru
                    </button>
                    <button
                        className={`px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap ${
                            sort === "terlama"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-gray-100 text-gray-500"
                        }`}
                        onClick={() => onSortChange("terlama")}
                    >
                        Terlama
                    </button>
                </div>
            </div>
        </>
    );
};

export default ProfileTabs;
