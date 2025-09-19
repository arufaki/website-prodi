import { Head, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { Toast } from "../../utils/toast";

export default function Dashboard({
    user,
    roles,
    flash,
    tracerStudy,
    repositoryPractice,
    threads,
    posts,
}) {
    useEffect(() => {
        if (flash?.toast_warning) {
            Toast.fire({
                icon: "warning",
                title: flash.toast_warning,
            });
        }
    }, [flash]);

    // Fungsi untuk mendapatkan inisial dari nama
    const getInitials = (name) => {
        if (!name) return "U";
        const words = name.trim().split(" ");
        if (words.length === 1) {
            return words[0].charAt(0).toUpperCase();
        }
        return (
            words[0].charAt(0) + words[words.length - 1].charAt(0)
        ).toUpperCase();
    };

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-screen overflow-hidden">
                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-auto">
                    <div className="p-6 md:p-8">
                        <h2 className="text-3xl font-semibold mb-6 hidden md:block">
                            Dashboard User
                        </h2>

                        {/* User Info */}
                        <div className="bg-white p-6 rounded-lg shadow flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-gray-200 rounded-full w-16 h-16 flex items-center justify-center">
                                    {user.avatar ? (
                                        <img
                                            src={user.avatar}
                                            alt="Profile"
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-2xl font-bold text-gray-600">
                                            {getInitials(user.name)}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <p className="text-lg text-gray-600">
                                        Welcome back,
                                    </p>
                                    <p className="text-2xl font-bold text-gray-800">
                                        {user.name}
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {roles.map((role, index) => (
                                            <span
                                                key={index}
                                                className="inline-block border border-green-500 bg-green-100 text-green-700 text-sm px-2 py-1 rounded-full capitalize"
                                            >
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* API Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <StatBox
                                label="Tracer Study Submitting"
                                value={tracerStudy}
                            />
                            <StatBox
                                label="Kerja Praktek Submitted"
                                value={repositoryPractice}
                            />
                            <StatBox label="Forum Thread" value={threads} />
                            <StatBox label="Forum Post" value={posts} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

function StatBox({ label, value }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-gray-600">{label}</p>
            <p className="text-3xl text-purple-600 font-semibold">{value}</p>
        </div>
    );
}
