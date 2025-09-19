import CommentList from "./CommentList";
import dayjs from "dayjs";
import "dayjs/locale/id";
import relativeTime from "dayjs/plugin/relativeTime";
import { MessageCircle, Heart, Share2 } from "lucide-react";
import { Link, router } from "@inertiajs/react";

// Konfigurasi dayjs
dayjs.extend(relativeTime);
dayjs.locale("id");

const ThreadDetail = ({ thread }) => {
    const handleLike = () => {
        const endpoint = thread.is_liked
            ? `/forum/thread/${thread.id}/unlike`
            : `/forum/thread/${thread.id}/like`;

        router.post(
            endpoint,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    // Refresh halaman untuk mendapatkan data terbaru
                    router.reload({ only: ["thread"] });
                },
            }
        );
    };

    const formatDate = (date) => {
        return dayjs(date).fromNow();
    };

    console.log(thread);

    return (
        <div className="bg-white rounded-xl">
            {/* Header Thread */}
            <div className="p-6 border-b border-gray-200">
                <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <Link href={`/forum/profile/${thread.user.id}`}>
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                            {!thread.user?.avatar ? (
                                <span className="w-full h-full flex items-center justify-center text-blue-700 font-bold text-lg">
                                    {thread.user?.name
                                        ? thread.user.name
                                              .split(" ")
                                              .map((n) => n[0])
                                              .join("")
                                              .toUpperCase()
                                        : "?"}
                                </span>
                            ) : (
                                <img
                                    src={thread.user?.avatar}
                                    alt="Avatar"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            )}
                        </div>
                    </Link>

                    {/* Info Thread */}
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <h1 className="text-2xl font-bold text-gray-800">
                                {thread.title}
                            </h1>
                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-600 rounded-full uppercase">
                                {thread.category}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <div className="flex items-center gap-1">
                                <span className="font-semibold text-blue-600 cursor-pointer">
                                    <Link
                                        href={`/forum/profile/${thread.user.id}`}
                                    >
                                        {thread.user?.name}
                                    </Link>
                                </span>
                            </div>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                                <span>{formatDate(thread.created_at)}</span>
                            </div>
                        </div>

                        {/* Aksi Thread */}
                        <div className="flex items-center gap-6 text-gray-500">
                            <button
                                onClick={handleLike}
                                className={`flex items-center gap-2 transition-colors cursor-pointer ${
                                    thread.is_liked
                                        ? "text-red-500"
                                        : "hover:text-red-500"
                                }`}
                            >
                                <Heart
                                    size={18}
                                    className={
                                        thread.is_liked ? "fill-current" : ""
                                    }
                                />
                                <span className="text-sm">
                                    {thread.likes_count} Love
                                </span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-blue-600 transition-colors cursor-pointer">
                                <MessageCircle size={18} />
                                <span className="text-sm">
                                    {thread.posts?.length || 0} Komentar
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Konten Thread */}
            <div className="p-6">
                {/* Gambar Thread */}
                {thread.image && (
                    <div className="mb-6 rounded-xl overflow-hidden">
                        <img
                            src={`/storage/${thread.image}`}
                            alt="Thread"
                            className="w-full max-h-[500px] object-cover object-center"
                        />
                    </div>
                )}

                {/* Isi Thread */}
                <div className="prose max-w-none">
                    <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                        {thread.content}
                    </div>
                </div>
            </div>

            {/* Komentar */}
            <div className="border-t border-gray-200">
                <div className="p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">
                        Komentar ({thread.posts?.length || 0})
                    </h2>
                    <CommentList posts={thread.posts} threadId={thread.id} />
                </div>
            </div>
        </div>
    );
};

export default ThreadDetail;
