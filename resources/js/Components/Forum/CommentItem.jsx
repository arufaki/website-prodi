import InputField from "../Elements/InputField";
import useCrud from "../../hooks/useCrud";
import { Toast } from "../../utils/toast";
import dayjs from "dayjs";
import "dayjs/locale/id";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import { Reply } from "lucide-react";

// Konfigurasi dayjs
dayjs.extend(relativeTime);
dayjs.locale("id");

const CommentItem = ({ post, threadId, level = 0 }) => {
    const [isReplying, setIsReplying] = useState(false);
    const { handleSubmit, isProcessing, formData, setFormData, handleChange } =
        useCrud({
            thread_id: threadId,
            content: "",
            parent_id: post.id,
        });

    const handleReply = (e) => {
        e.preventDefault();
        if (!formData.content.trim()) {
            Toast.fire({
                icon: "warning",
                title: "Komentar tidak boleh kosong",
            });
            return;
        }

        // Update formData sebelum submit
        setFormData({
            thread_id: threadId,
            content: formData.content,
            parent_id: post.id,
        });

        handleSubmit(e, "/forum/comment", {
            onSuccess: () => {
                // Reset form dan state
                setFormData({
                    thread_id: threadId,
                    content: "",
                    parent_id: post.id,
                });
                setIsReplying(false);
                Toast.fire({
                    icon: "success",
                    title: "Balasan berhasil ditambahkan",
                });
            },
            onError: () => {
                Toast.fire({
                    icon: "error",
                    title: "Gagal menambahkan balasan",
                });
            },
        });
    };

    return (
        <div className={`flex gap-4 ${level > 0 ? "ml-8" : ""}`}>
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-semibold">
                    {post.user?.name?.charAt(0) || "A"}
                </span>
            </div>

            {/* Konten Komentar */}
            <div className="flex-1">
                <div className="bg-gray-50 rounded-xl p-4">
                    {/* Header Komentar */}
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-800">
                            {post.user?.name}
                        </span>
                        <span className="text-gray-400 text-sm">
                            {dayjs(post.created_at).fromNow()}
                        </span>
                    </div>

                    {/* Isi Komentar */}
                    <div className="text-gray-700 whitespace-pre-line mb-2">
                        {post.content}
                    </div>

                    {/* Tombol Balas */}
                    {level === 0 && (
                        <button
                            onClick={() => setIsReplying(!isReplying)}
                            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                        >
                            <Reply size={14} />
                            Balas
                        </button>
                    )}

                    {/* Form Balas */}
                    {isReplying && (
                        <form onSubmit={handleReply} className="mt-3">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                                        <span className="text-gray-600 font-semibold">
                                            {post.user?.name
                                                ?.charAt(0)
                                                .toUpperCase() || "A"}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <textarea
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                        rows="3"
                                        id="content"
                                        name="content"
                                        value={formData.content}
                                        onChange={handleChange}
                                        placeholder="Tulis balasan..."
                                        disabled={isProcessing}
                                    ></textarea>
                                    <div className="mt-2 flex justify-end">
                                        <button
                                            type="submit"
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                                            disabled={isProcessing}
                                        >
                                            {isProcessing
                                                ? "Mengirim..."
                                                : "Kirim Balasan"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    )}
                </div>

                {/* Balasan */}
                {post.replies && post.replies.length > 0 && (
                    <div className="mt-4 space-y-4">
                        {post.replies.map((reply) => (
                            <CommentItem
                                key={reply.id}
                                post={reply}
                                threadId={threadId}
                                level={level + 1}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CommentItem;
