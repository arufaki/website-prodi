import React from "react";
import { Clock } from "react-feather";
import Divider from "../Elements/Divider";
import { Link } from "@inertiajs/react";
import { stripHtml, truncateText } from "../../utils/formatDatewithCategory";

const NewsSection = ({ data }) => {
    const formatDate = (dateString) => {
        if (!dateString) return "Tanggal tidak tersedia";

        const date = new Date(dateString);
        if (isNaN(date.getTime())) return "Tanggal tidak valid";

        return new Intl.DateTimeFormat("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }).format(date);
    };

    return (
        <section>
            <div className="bg-gray-50">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 md:py-12 py-6">
                    <div className="flex justify-between mb-6">
                        <p className="lg:text-4xl md:text-4xl text-3xl font-semibold text-nowrap">
                            Berita Terbaru
                        </p>
                        <Link
                            href="/berita"
                            className="px-3 py-1 flex items-center border border-dark rounded-full text-sm text-nowrap hover:bg-dark hover:text-white transition duration-300"
                        >
                            Berita lainnya
                        </Link>
                    </div>
                    <div className="flex lg:flex-row flex-col lg:gap-8 gap-4 items-start">
                        {data.slice(0, 1).map((news, index) => (
                            <div key={index} className="flex-1 w-full">
                                <img
                                    src={
                                        news.thumbnail?.startsWith("https://")
                                            ? news.thumbnail
                                            : `/storage/${news.thumbnail}`
                                    }
                                    alt="foto"
                                    className="w-full rounded-2xl object-cover object-center"
                                />
                                <div className="flex gap-4 mt-4">
                                    <p className="text-gray-500 text-sm">
                                        By Admin SI
                                    </p>
                                    <p className="text-gray-500 text-sm flex items-center gap-2">
                                        <Clock className="md:w-5 md:h-5 w-4 h-4 -mt-0.5" />
                                        {formatDate(news.created_at)}
                                    </p>
                                </div>
                                <Link
                                    href={"/berita/" + news.slug}
                                    className="font-semibold line-clamp-2 sm:text-2xl text-xl mt-2 hover:text-secondary transition duration-100"
                                >
                                    {news.title}
                                </Link>
                                <p className="text-gray-800 text-sm mt-2">
                                    {truncateText(stripHtml(news.content), 180)}
                                </p>
                            </div>
                        ))}

                        <Divider style="bg-gray-200 lg:hidden" />

                        <div className="flex-1">
                            <div className="flex flex-col gap-4">
                                {data.slice(1, 5).map((news, index) => (
                                    <React.Fragment key={index}>
                                        <div className="flex">
                                            <img
                                                src={
                                                    news.thumbnail?.startsWith(
                                                        "https://"
                                                    )
                                                        ? news.thumbnail
                                                        : `/storage/${news.thumbnail}`
                                                }
                                                alt="foto"
                                                className="w-36 rounded-xl object-cover object-center"
                                            />
                                            <div className="ml-5">
                                                <Link
                                                    href={
                                                        "/berita/" + news.slug
                                                    }
                                                    className="font-semibold md:text-xl text-lg hover:text-secondary transition-all duration-100 line-clamp-2"
                                                >
                                                    {news.title}
                                                </Link>
                                                <p className="text-gray-800 text-sm mt-2">
                                                    {truncateText(
                                                        stripHtml(news.content),
                                                        180
                                                    )}
                                                </p>
                                                <div className="flex gap-4 mt-3">
                                                    <p className="text-gray-500 md:text-sm text-xs">
                                                        By Admin SI
                                                    </p>
                                                    <p className="text-gray-500 md:text-sm text-xs flex items-center gap-2 -mt-0.5">
                                                        <Clock className="shrink-0 w-4 h-4 -mt-0.5" />
                                                        <span>
                                                            {formatDate(
                                                                news.created_at
                                                            )}
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <Divider style="bg-gray-200" />
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;
