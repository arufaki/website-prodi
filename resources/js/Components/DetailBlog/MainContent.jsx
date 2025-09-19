import { Facebook, Twitter } from "react-feather";
import dayjs from "dayjs";
import "dayjs/locale/id"; // Import locale Indonesia
import CommentItem from "./CommentItem";
import useCrud from "../../hooks/useCrud";
import {
    Heart,
    MessageCircleIcon,
    MessageSquareIcon,
    SendIcon,
} from "lucide-react";
import { useState } from "react";
import { router } from "@inertiajs/react";

// Set locale ke Indonesia
dayjs.locale("id");

const MainContent = ({
    blog,
    comments,
    replies,
    auth,
    blogLikes,
    commentLikes,
}) => {
    const [likes, setLikes] = useState(blogLikes);
    const [isLiked, setIsLiked] = useState(
        blogLikes.some((like) => like.user_id === auth?.user?.id)
    );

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
            "/blog/like",
            {
                blog_id: blog.id,
                user_id: auth.user.id,
            },
            {
                preserveScroll: true,
                onSuccess: (response) => {
                    const newLikes = response.props.blogLikes;
                    setLikes(newLikes);
                    setIsLiked(
                        newLikes.some((like) => like.user_id === auth.user.id)
                    );
                },
            }
        );
    };

    const { formData, handleChange, handleSubmit, isProcessing } = useCrud({
        blog_id: blog?.id,
        user_id: auth.user?.id,
        content: "",
    });

    const handleShare = (platform) => {
        const url = window.location.href;
        const title = blog.title;
        let shareUrl = "";

        switch (platform) {
            case "facebook":
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    url
                )}`;
                break;
            case "twitter":
                shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
                    url
                )}&text=${encodeURIComponent(title)}`;
                break;
            case "whatsapp":
                shareUrl = `https://wa.me/?text=${encodeURIComponent(
                    `${title} ${url}`
                )}`;
                break;
            case "telegram":
                shareUrl = `https://t.me/share/url?url=${encodeURIComponent(
                    url
                )}&text=${encodeURIComponent(title)}`;
                break;
            default:
                return;
        }

        window.open(shareUrl, "_blank", "width=600,height=400");
    };

    return (
        <div className="lg:col-span-2">
            <h1 className="font-bold text-3xl mb-8">{blog.category.name}</h1>
            <div className="p-3 bg-gray-100 rounded-2xl">
                <img
                    src={
                        blog.thumbnail.startsWith("https://")
                            ? blog.thumbnail
                            : `/storage/${blog.thumbnail}`
                    }
                    alt=""
                    className="w-full rounded-2xl h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 object-cover"
                />

                <div className="pt-2 sm:p-6">
                    <div className=" flex items-center justify-between">
                        <div className="p-1 bg-red-100 rounded-2xl">
                            <p className="px-3 text-red-500 text-xs font-bold tracking-wider uppercase">
                                {blog.category.name}
                            </p>
                        </div>
                        <div className="p-1 flex flex-row items-center justify-center ml-auto space-x-1 cursor-pointer">
                            <div className="flex mr-2 sm:mr-3">
                                <button
                                    onClick={handleLike}
                                    className="flex items-center cursor-pointer"
                                >
                                    <Heart
                                        className={`${
                                            isLiked
                                                ? "fill-red-500 text-red-500"
                                                : "text-gray-500"
                                        } transition-colors duration-200`}
                                    />
                                    <p className="ml-3 text-base font-semibold text-gray-500">
                                        {likes.length > 0 ? likes.length : 0}
                                    </p>
                                </button>
                            </div>
                            <div className="flex mr-2 sm:mr-3">
                                <MessageSquareIcon className="text-gray-500" />
                                <p className="ml-3 text-base font-semibold text-gray-500">
                                    {comments.length}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="py-1">
                        <div className="flex items-center justify-between mb-3">
                            <div className="sm:max-w-[70%] font-semibold">
                                <h2>{blog.title}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="py-1">
                        <div className="flex items-center justify-between mb-1">
                            <div className="max-w-[65%] text-gray-600">
                                <h5>
                                    By <strong>{blog.user.name}</strong>
                                </h5>
                                <p>
                                    {dayjs(blog.created_at).format(
                                        "DD MMMM YYYY"
                                    )}
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleShare("facebook")}
                                    className="p-2 rounded-full bg-blue-200 hover:bg-blue-100 transition duration-300 cursor-pointer"
                                    title="Share on Facebook"
                                >
                                    <Facebook className="w-5 h-5 text-blue-600" />
                                </button>
                                <button
                                    onClick={() => handleShare("twitter")}
                                    className="p-2 rounded-full bg-sky-200 hover:bg-sky-100 transition duration-300 cursor-pointer"
                                    title="Share on Twitter"
                                >
                                    <Twitter className="w-5 h-5 text-sky-600" />
                                </button>
                                <button
                                    onClick={() => handleShare("whatsapp")}
                                    className="p-2 rounded-full bg-green-200 hover:bg-green-100 transition duration-300 cursor-pointer"
                                    title="Share on WhatsApp"
                                >
                                    <MessageCircleIcon className="w-5 h-5 text-green-600" />
                                </button>
                                <button
                                    onClick={() => handleShare("telegram")}
                                    className="p-2 rounded-full bg-blue-200 hover:bg-blue-100 transition duration-300 cursor-pointer"
                                    title="Share on Telegram"
                                >
                                    <SendIcon className="w-5 h-5 text-blue-600" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-3">
                <div className="p-6 text-gray-600 space-y-4">
                    <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                </div>
            </div>

            {/* Comments Section */}
            <div className="mt-8">
                <h3 className="text-xl font-semibold mb-6">
                    Komentar ({comments.length})
                </h3>

                {/* Comment Form */}
                <div className="mb-8">
                    {auth?.user ? (
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                                    <span className="text-gray-600 font-semibold">
                                        {auth.user.name.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                            </div>
                            <form
                                onSubmit={(e) =>
                                    handleSubmit(e, "/blog/comment")
                                }
                                className="flex-1"
                            >
                                <textarea
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    rows="3"
                                    id="content"
                                    value={formData.content}
                                    onChange={handleChange}
                                    placeholder="Tulis komentar..."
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
                                            : "Kirim Komentar"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="text-center p-6 bg-gray-50 rounded-lg">
                            <p className="text-gray-600 mb-4">
                                Silakan login untuk menambahkan komentar
                            </p>
                            <a
                                href={`/login?redirect=${encodeURIComponent(
                                    window.location.pathname
                                )}`}
                                className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                            >
                                Login
                            </a>
                        </div>
                    )}
                </div>

                {/* Comments List */}
                <div className="comment space-y-6">
                    {comments.map((comment) => (
                        <CommentItem
                            key={comment.id}
                            blogId={blog.id}
                            auth={auth}
                            comment={comment}
                            replies={replies.filter(
                                (reply) => reply.parent_id === comment.id
                            )}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MainContent;
