import { Link } from "@inertiajs/react";
import { useState } from "react";
import { ArrowUpRight } from "react-feather";
import dayjs from "dayjs";

// Fungsi untuk menghapus tag HTML
function stripHtml(html) {
    if (!html) return "";
    // Hapus tag HTML
    let text = html.replace(/<[^>]+>/g, "");
    // Hapus &nbsp; dan entity HTML lain
    text = text.replace(/&nbsp;|&amp;|&quot;|&lt;|&gt;|&#39;/g, " ");
    // Hilangkan spasi berlebih
    return text.replace(/\s+/g, " ").trim();
}

const BlogCard = ({
    title,
    content,
    author,
    date,
    category,
    image,
    style,
    link,
}) => {
    const [hover, setHover] = useState(false);
    const formattedDate = dayjs(date).format("DD MMMM YYYY");

    return (
        <Link
            href={link}
            className={`cursor-pointer ${style}`}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            <div className="relative">
                <img
                    src={
                        image.startsWith("https://")
                            ? image
                            : `/storage/${image}`
                    }
                    alt={title}
                    className="w-full h-[240px] object-cover"
                />

                <div
                    className={`absolute top-0 right-0 w-10 h-10 transition-all duration-300 ${
                        hover ? "bg-white" : ""
                    }`}
                    style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
                ></div>
                <div
                    className={`absolute top-0 right-0 w-10 h-10 transition-all duration-300 rotate-180 ${
                        hover ? "bg-black" : ""
                    }`}
                    style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
                ></div>

                <div className="absolute bottom-0 z-20 flex flex-row justify-between px-4 py-6 w-full">
                    <div>
                        <h6 className="text-white font-semibold">
                            {author?.name ?? "Admin SI"}
                        </h6>
                        <p className="text-white">{formattedDate}</p>
                    </div>
                    <p className="text-white font-semibold">{category}</p>
                </div>
                <span className="block p-10 backdrop-blur-sm absolute bottom-0 w-full"></span>
            </div>

            <div>
                <h1
                    className={`font-semibold text-base pt-6 pb-2 line-clamp-2 ${
                        hover ? "underline" : ""
                    }`}
                >
                    {title}
                </h1>
                <p className="text-gray-800 text-sm line-clamp-3">
                    {stripHtml(content)}
                </p>
            </div>
            <div>
                <p className="flex flex-row gap-1 font-semibold py-4 text-sm">
                    Read post{" "}
                    <ArrowUpRight
                        size={20}
                        className={`transition-all duration-300 ${
                            hover ? "rotate-[48deg]" : ""
                        }`}
                    />
                </p>
            </div>
        </Link>
    );
};

export default BlogCard;
