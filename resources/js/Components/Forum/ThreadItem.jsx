import { MessageCircle, Heart } from "lucide-react";

const ThreadItem = ({ thread }) => {
    return (
        <div
            className={`bg-white rounded-xl shadow-sm p-5 flex flex-col md:flex-row md:items-center md:justify-between border-l-4 ${thread.categoryColor} hover:shadow-md transition-shadow`}
        >
            <div className="flex flex-row gap-4 items-start w-full">
                <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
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
                </div>
                <div className="flex-1">
                    <div className="font-bold text-lg text-gray-800 mb-1">
                        {thread.title}
                    </div>
                    <div className="text-sm text-gray-500 mb-2 cursor-pointer">
                        Dibuat oleh{" "}
                        <span className="font-semibold text-blue-600">
                            {thread.user?.name}
                        </span>{" "}
                        • {thread.time}
                    </div>
                    <div className="text-sm text-gray-600 line-clamp-2">
                        {thread.content}
                    </div>
                    {thread.image && (
                        <div className="mt-2">
                            <img
                                src={`/storage/${thread.image}`}
                                alt="Thread"
                                className="w-20 h-20 object-cover rounded-lg"
                            />
                        </div>
                    )}
                </div>
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 mt-4 md:mt-0 md:ml-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-red-400 text-lg">
                            <Heart fill="currentColor" />
                        </span>
                        <span className="text-gray-600 text-sm">
                            {thread.likes_count || 0}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400 text-lg">
                            <MessageCircle
                                fill="currentColor"
                                className="rotate-280"
                            />
                        </span>
                        <span className="text-gray-600 text-sm">
                            {thread.posts?.length || 0}
                        </span>
                    </div>
                </div>
                <div className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded uppercase">
                    {thread.category}
                </div>
            </div>
        </div>
    );
};

export default ThreadItem;
