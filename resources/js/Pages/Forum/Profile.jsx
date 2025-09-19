import { useState, useEffect } from "react";
import { router } from "@inertiajs/react";
import ProfileHeader from "@/Components/Forum/Profile/ProfileHeader";
import ProfileActions from "@/Components/Forum/Profile/ProfileActions";
import {
    ProfileInfo,
    ProfileDetail,
} from "@/Components/Forum/Profile/ProfileInfo";
import ProfileTabs from "@/Components/Forum/Profile/ProfileTabs";
import ProfileContent from "@/Components/Forum/Profile/ProfileContent";

const Profile = ({
    threads,
    users,
    followers,
    following,
    isFollowing: initialIsFollowing,
    posts,
    auth,
    profileUser,
}) => {
    const [activeTab, setActiveTab] = useState("thread");
    const [sort, setSort] = useState("terbaru");
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);

    useEffect(() => {
        setIsFollowing(initialIsFollowing);
    }, [initialIsFollowing]);

    // Mengambil data user dari thread pertama jika ada, jika tidak ada pakai profileUser
    let user = threads && threads.length > 0 ? threads[0].user : null;
    if (!user && profileUser) {
        user = profileUser;
    }

    // Jika user tetap null, tampilkan pesan tidak ditemukan
    // Tapi jika profileUser ada dan auth.user.id === profileUser.id, render profil sendiri
    if (!user) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-gray-500">
                    Data pengguna tidak ditemukan
                </div>
            </div>
        );
    }

    // Fungsi untuk mengurutkan data
    const sortData = (data) => {
        return [...data].sort((a, b) => {
            const dateA = new Date(a.created_at);
            const dateB = new Date(b.created_at);
            return sort === "terbaru" ? dateB - dateA : dateA - dateB;
        });
    };

    // Data yang sudah diurutkan
    const sortedThreads = sortData(threads);
    const sortedPosts = sortData(
        posts.filter((post) => post.parent_id === null)
    );

    const handleFollow = () => {
        if (!users) {
            router.visit("/login");
            return;
        }

        if (isFollowing) {
            // Unfollow
            router.post(
                `/forum/profile/${user.id}/unfollow`,
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        setIsFollowing(false);
                        router.reload({ only: ["followers"] });
                    },
                }
            );
        } else {
            // Follow
            router.post(
                `/forum/profile/${user.id}/follow`,
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        setIsFollowing(true);
                        router.reload({ only: ["followers"] });
                    },
                }
            );
        }
    };

    return (
        <div className="flex flex-col md:flex-row md:justify-center gap-4 md:gap-8 max-w-7xl mx-auto py-4 md:py-8 px-2 md:px-4">
            {/* Left/Main Content */}
            <div className="flex-1 w-full max-w-2xl mx-auto md:mx-0">
                <ProfileHeader user={user} />

                {/* Profile Info - Mobile */}
                <div className="md:hidden mt-10 mb-4 px-4">
                    <ProfileInfo
                        user={user}
                        followers={followers}
                        following={following}
                    />
                    <ProfileActions
                        user={user}
                        users={users}
                        isFollowing={isFollowing}
                        onFollow={handleFollow}
                    />
                </div>

                <div className="mb-2 flex flex-col gap-1 pt-4 md:pt-8 px-4">
                    <div className="hidden md:flex items-center gap-2">
                        <span className="text-xl font-bold">{user.name}</span>
                    </div>
                </div>

                <ProfileTabs
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    sort={sort}
                    onSortChange={setSort}
                />

                <ProfileContent
                    activeTab={activeTab}
                    sortedThreads={sortedThreads}
                    sortedPosts={sortedPosts}
                />
            </div>

            {/* Right Sidebar - Hidden on Mobile */}
            <div className="hidden md:block w-80 flex-shrink-0 flex-col gap-4 sticky top-8 h-fit">
                <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
                    <ProfileInfo
                        user={user}
                        followers={followers}
                        following={following}
                    />
                    <ProfileActions
                        user={user}
                        users={users}
                        isFollowing={isFollowing}
                        onFollow={handleFollow}
                    />
                </div>
                <ProfileDetail user={user} className="mt-4" />
            </div>
        </div>
    );
};

export default Profile;
