import React from "react";
import { Link, usePage } from "@inertiajs/react";
import { ThumbsUp, MessageCircle, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import useCrud from "../../../hooks/useCrud";

const ThreadItem = ({ thread, user }) => {
    const { handleDelete } = useCrud();
    const { auth } = usePage().props;

    const isOwner = auth.user && auth.user.id === thread.user_id;
    const isDisabled =
        thread.status === "pending" || thread.status === "rejected";

    const threadContent = (
        <div
            className={`bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4 ${
                isDisabled
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:shadow-md transition-shadow"
            }`}
        >
            <div className="text-xs text-gray-400 mb-1">
                Membuat thread •{" "}
                {dayjs(thread.created_at).format("DD MMMM YYYY HH:mm")}
            </div>
            {thread.status === "rejected" ? (
                <div className="text-gray-400">Thread ditolak admin</div>
            ) : (
                <>
                    <div className="font-bold text-sm md:text-base mb-1 line-clamp-2">
                        {thread.title}
                    </div>
                    <div className="text-gray-700 text-sm md:text-base mb-2 line-clamp-3">
                        {thread.content}
                    </div>
                    <div className="text-xs text-gray-500 mb-2">
                        Kategori: {thread.category}
                    </div>
                    {thread.status === "pending" && (
                        <div className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full mb-2">
                            Pending
                        </div>
                    )}
                </>
            )}
            <div className="flex gap-4 md:gap-6 mt-2 text-gray-400">
                <button className="flex items-center gap-1 hover:text-blue-500">
                    <ThumbsUp className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-xs">{thread.likes_count}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-blue-500">
                    <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="text-xs">{thread.posts.length}</span>
                </button>
                {isOwner && (
                    <button
                        className="flex items-center gap-1 hover:text-red-500 ml-auto cursor-pointer"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            // Di sini nanti bisa ditambah fungsi delete
                            console.log("Delete thread:", thread.id);
                            handleDelete(thread.id, `/forum/thread/`);
                        }}
                    >
                        <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                        <span className="text-xs">Hapus</span>
                    </button>
                )}
            </div>
        </div>
    );

    if (isDisabled) {
        return threadContent;
    }

    return <Link href={`/forum/detail/${thread.slug}`}>{threadContent}</Link>;
};

const PostItem = ({ post }) => (
    <Link
        href={`/forum/detail/${post.thread.slug}`}
        className="bg-white rounded-lg md:rounded-xl shadow p-3 md:p-4"
    >
        <div className="text-xs text-gray-400 mb-1">
            Mengomentari thread •{" "}
            {dayjs(post.created_at).format("DD MMMM YYYY HH:mm")}
        </div>
        <div className="font-bold text-sm md:text-base mb-1 line-clamp-2">
            {post.thread.title}
        </div>
        <div className="text-gray-700 text-sm md:text-base mb-2 line-clamp-3">
            {post.content}
        </div>
        <div className="text-xs text-gray-500 mb-2">
            Kategori: {post.thread.category}
        </div>
    </Link>
);

const ProfileContent = ({ activeTab, sortedThreads, sortedPosts }) => {
    return (
        <div className="px-2 md:px-0">
            {activeTab === "thread" && (
                <div className="flex flex-col gap-3 md:gap-4">
                    {sortedThreads.length === 0 ? (
                        <div className="text-gray-400 text-center py-4">
                            Belum ada thread.
                        </div>
                    ) : (
                        sortedThreads.map((thread) => (
                            <ThreadItem key={thread.id} thread={thread} />
                        ))
                    )}
                </div>
            )}
            {activeTab === "post" && (
                <div className="flex flex-col gap-3 md:gap-4">
                    {sortedPosts.length === 0 ? (
                        <div className="text-gray-400 text-center py-4">
                            Belum ada komentar.
                        </div>
                    ) : (
                        sortedPosts.map((post) => (
                            <PostItem key={post.id} post={post} />
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default ProfileContent;
