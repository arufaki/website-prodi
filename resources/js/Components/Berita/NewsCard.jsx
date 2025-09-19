import dayjs from "dayjs";
import { Link } from "@inertiajs/react";
import { stripHtml, truncateText } from "../../utils/formatDatewithCategory";

const NewsCard = ({ news }) => {
    return (
        <Link
            href={`/berita/${news.slug}`}
            className="w-full px-2 mb-5 cursor-pointer min-[1400px]:mb-10"
        >
            <div className="overflow-hidden">
                <img
                    src={
                        news.thumbnail.startsWith("https://")
                            ? news.thumbnail
                            : `/storage/${news.thumbnail}`
                    }
                    alt={news.title}
                    className="w-full h-[350px] object-cover transition-transform duration-300 ease-in-out hover:scale-110"
                />
            </div>

            <p className="text-sm text-gray-400 mt-4 mb-2">
                {dayjs(news.created_at).format("D MMMM YYYY")}
            </p>
            <h1 className="font-semibold text-md hover:underline hover:text-secondary">
                {news.title}
            </h1>
            <p className="mt-2 text-gray-700">
                {truncateText(stripHtml(news.content), 180)}
            </p>
        </Link>
    );
};

export default NewsCard;
