import InputField from "../Elements/InputField";
import useCrud from "../../hooks/useCrud";
import { Toast } from "../../utils/toast";
import CommentItem from "./CommentItem";

const CommentList = ({ posts = [], threadId }) => {
    const { formData, handleChange, handleSubmit, isProcessing, setFormData } =
        useCrud({
            thread_id: threadId,
            content: "",
        });

    const handleAddComment = (e) => {
        e.preventDefault();

        if (!formData.content.trim()) {
            Toast.fire({
                icon: "warning",
                title: "Komentar tidak boleh kosong",
            });
            return;
        }

        // Reset form
        setFormData((prev) => ({ ...prev, content: "" }));

        // Kirim ke server
        handleSubmit(e, "/forum/comment", {
            onSuccess: () => {
                Toast.fire({
                    icon: "success",
                    title: "Komentar berhasil ditambahkan",
                });
            },
            onError: () => {
                Toast.fire({
                    icon: "error",
                    title: "Gagal menambahkan komentar",
                });
            },
        });
    };

    // Kelompokkan komentar berdasarkan parent_id
    const groupedPosts = posts.reduce((acc, post) => {
        if (!post.parent_id) {
            // Ini adalah komentar utama
            acc[post.id] = {
                ...post,
                replies: [],
            };
        } else {
            // Ini adalah balasan
            if (!acc[post.parent_id]) {
                acc[post.parent_id] = {
                    ...posts.find((p) => p.id === post.parent_id),
                    replies: [],
                };
            }
            acc[post.parent_id].replies.push(post);
        }
        return acc;
    }, {});

    const mainComments = Object.values(groupedPosts);

    return (
        <div>
            {/* Input komentar */}
            <form onSubmit={handleAddComment} className="mb-6">
                <div className="flex gap-2 items-end">
                    <InputField
                        type="text"
                        id="content"
                        placeholder="Tulis komentar..."
                        value={formData.content}
                        onChange={handleChange}
                        className="flex-1"
                        defaultClassName="mb-0"
                    />
                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isProcessing ? "Mengirim..." : "Kirim"}
                    </button>
                </div>
            </form>

            {/* Daftar komentar */}
            {mainComments.length > 0 ? (
                <div className="space-y-4">
                    {mainComments.map((post) => (
                        <CommentItem
                            key={post.id}
                            post={post}
                            threadId={threadId}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-gray-400 text-sm text-center py-4">
                    Belum ada komentar.
                </div>
            )}
        </div>
    );
};

export default CommentList;
