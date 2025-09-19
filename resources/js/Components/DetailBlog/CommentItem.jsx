import { useState } from "react";
import { ThumbsUp, CornerDownRight } from "react-feather";
import dayjs from "dayjs";
import "dayjs/locale/id";
import useCrud from "../../hooks/useCrud";
import { router } from "@inertiajs/react";

dayjs.locale("id");

const CommentItem = ({ comment, replies, auth, blogId }) => {
    const [showReplyForm, setShowReplyForm] = useState(false);
    const [isLiked, setIsLiked] = useState(
        comment.likes?.some((like) => like.user_id === auth?.user?.id)
    );
    const [likesCount, setLikesCount] = useState(comment?.likes?.length || 0);

    const handleLike = () => {
        if (!auth?.user) {
            router.visit(
                `/login?redirect=${encodeURIComponent(
                    window.location.pathname
                )}`
            );
            return;
        }

        router.post(
            "/blog/comment/like",
            {
                comment_id: comment.id,
                user_id: auth.user.id,
            },
            {
                preserveScroll: true,
                onSuccess: (response) => {
                    const newLikes = response.props.commentLikes;
                    setLikesCount(newLikes.length);
                    setIsLiked(
                        newLikes.some((like) => like.user_id === auth.user.id)
                    );
                },
            }
        );
    };

    const { formData, handleChange, handleSubmit, isProcessing, setFormData } =
        useCrud({
            blog_id: blogId,
            user_id: auth?.user?.id,
            content: "",
            parent_id: comment.id,
        });

    return (
        <div className="space-y-4">
            <div className="flex space-x-4">
                <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-600 font-semibold">
                            {comment.user.name.charAt(0).toUpperCase()}
                        </span>
                    </div>
                </div>
                <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg px-4 py-2">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-sm">
                                {comment.user.name}
                            </h4>
                            <span className="text-xs text-gray-500">
                                {dayjs(comment.created_at).format(
                                    "DD MMM YYYY, HH:mm"
                                )}
                            </span>
                        </div>
                        <p className="text-gray-600 text-sm mt-1">
                            {comment.content}
                        </p>
                        <div className="mt-2 flex items-center space-x-4">
                            <button
                                onClick={handleLike}
                                className="flex items-center text-xs text-gray-500 hover:text-blue-600 cursor-pointer"
                            >
                                <ThumbsUp
                                    className={`w-4 h-4 mr-1 ${
                                        isLiked
                                            ? "fill-blue-600 text-blue-600"
                                            : ""
                                    }`}
                                />
                                {likesCount > 0 ? likesCount : "Suka"}
                            </button>
                            {auth?.user && (
                                <button
                                    onClick={() =>
                                        setShowReplyForm(!showReplyForm)
                                    }
                                    className="flex items-center text-xs text-gray-500 hover:text-blue-600"
                                >
                                    <CornerDownRight className="w-4 h-4 mr-1" />
                                    Balas
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Reply Form */}
                    {showReplyForm && auth?.user && (
                        <form
                            onSubmit={(e) => {
                                handleSubmit(e, "/blog/reply");
                                setShowReplyForm(false);
                            }}
                            className="mt-4 ml-4"
                        >
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                                        <span className="text-gray-600 font-semibold text-sm">
                                            {auth.user.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <textarea
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                                        rows="2"
                                        id="content"
                                        value={formData.content}
                                        onChange={handleChange}
                                        placeholder="Tulis balasan..."
                                        disabled={isProcessing}
                                    ></textarea>
                                    <div className="mt-2 flex justify-end space-x-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowReplyForm(false)
                                            }
                                            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                                        >
                                            Batal
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition duration-200"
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

                    {/* Replies */}
                    {replies && replies.length > 0 && (
                        <div className="mt-4 space-y-4">
                            {replies.map((reply) => (
                                <div
                                    key={reply.id}
                                    className="flex space-x-4 ml-4"
                                >
                                    <div className="flex-shrink-0">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                                            <span className="text-gray-600 font-semibold text-sm">
                                                {reply.user.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="bg-gray-50 rounded-lg px-4 py-2">
                                            <div className="flex items-center justify-between">
                                                <h4 className="font-semibold text-sm">
                                                    {reply.user.name}
                                                </h4>
                                                <span className="text-xs text-gray-500">
                                                    {dayjs(
                                                        reply.created_at
                                                    ).format("DD MMMM YYYY")}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 text-sm mt-1">
                                                {reply.content}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommentItem;
