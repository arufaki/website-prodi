import { useState } from "react";
import { Link } from "@inertiajs/react";
import ThreadDetail from "../../Components/Forum/ThreadDetail";

const ThreadDetailPage = ({ thread, user }) => {
    const [postLikes, setPostLikes] = useState({});

    // Inisialisasi likes untuk setiap post
    if (Array.isArray(thread.posts)) {
        thread.posts.forEach((post) => {
            if (post && post.id) {
                postLikes[post.id] = post.likes || 0;
            }
        });
    }

    const handleLike = (postId) => {
        setPostLikes((prev) => ({
            ...prev,
            [postId]: (prev[postId] || 0) + 1,
        }));
    };

    if (!user) {
        router.visit(`/login?redirect=/forum/${thread.slug}`);
        return null;
    }

    return (
        <div className="container mx-auto px-4 py-5">
            <div className="mb-4">
                <Link
                    href="/forum"
                    className="text-blue-500 hover:text-blue-700 flex items-center gap-2"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                    Kembali ke Forum
                </Link>
            </div>

            <ThreadDetail
                thread={thread}
                onLike={handleLike}
                likes={postLikes}
            />
        </div>
    );
};

export default ThreadDetailPage;
