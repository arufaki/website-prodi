import dayjs from "dayjs";
import trimTitle from "../../utils/trimText";
import { Link } from "@inertiajs/react";

const TopNews = ({ news }) => {
    return (
        <div className="rounded-2xl mb-5 mt-4">
            <div className="max-md:overflow-y-auto max-md:max-h-80">
                {news.map((top, index) => (
                    <div
                        className="mb-3  not-last:border-b border-gray-200 pb-3"
                        key={index + 1}
                    >
                        <div className="flex flex-row gap-5">
                            <h6 className="font-bold text-4xl text-primary w-4 text-center">
                                {index + 1}
                            </h6>
                            <Link
                                href={`/berita/${top.slug}`}
                                className="flex flex-col"
                            >
                                <p className="font-semibold text-md cursor-pointer hover:text-secondary hover:underline">
                                    {trimTitle(top.title)}
                                </p>
                                <p className="mt-2 text-sm text-gray-400">
                                    {dayjs(top.created_at).format(
                                        "D MMMM YYYY"
                                    )}
                                </p>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopNews;
