import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import { Share2, Check } from "lucide-react";

const ShareButton = ({ className = "" }) => {
    const [shareStatus, setShareStatus] = useState("");

    const handleShare = async (e) => {
        e.preventDefault();
        const shareUrl = window.location.href;
        const shareData = {
            title: "Profil Forum",
            text: "Lihat profil di Forum",
            url: shareUrl,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                setShareStatus("success");
            } else {
                await navigator.clipboard.writeText(shareUrl);
                setShareStatus("success");
            }
        } catch (error) {
            console.error("Error sharing:", error);
            setShareStatus("error");
        }

        setTimeout(() => {
            setShareStatus("");
        }, 2000);
    };

    return (
        <button
            onClick={handleShare}
            className={`flex items-center justify-center gap-1.5 ${className}`}
        >
            {shareStatus === "success" ? (
                <>
                    <Check size={16} />
                    <span className="text-xs">Tersalin!</span>
                </>
            ) : (
                <>
                    <Share2 size={16} />
                    <span className="text-xs">Bagikan</span>
                </>
            )}
        </button>
    );
};

const ProfileActions = ({
    user,
    users,
    isFollowing,
    onFollow,
    className = "",
}) => {
    return (
        <div className={`flex gap-2 w-full ${className}`}>
            {user.id === users ? (
                <Link
                    href={"/forum/settings"}
                    className="flex-1 bg-blue-50 text-blue-700 font-semibold py-1.5 rounded-lg border border-blue-200 hover:bg-blue-100 transition text-center text-sm"
                >
                    Edit Profil
                </Link>
            ) : (
                <button
                    onClick={onFollow}
                    className={`flex-1 font-semibold py-1.5 rounded-lg border transition text-sm ${
                        isFollowing
                            ? "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                            : "bg-blue-500 text-white border-blue-500 hover:bg-blue-600"
                    }`}
                >
                    {isFollowing ? "Unfollow" : "Follow"}
                </button>
            )}
            <ShareButton className="flex-1 bg-gray-50 text-gray-700 font-semibold py-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 transition text-sm" />
        </div>
    );
};

export default ProfileActions;
