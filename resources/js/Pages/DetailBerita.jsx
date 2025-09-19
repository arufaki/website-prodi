import { Head, Link } from "@inertiajs/react";
import dayjs from "dayjs";
import NewsCard from "../Components/Berita/NewsCard";
import { useRef } from "react";
import {
    Share2Icon,
    FacebookIcon,
    TwitterIcon,
    MessageCircleIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ArrowLeftIcon,
} from "lucide-react";

const DetailBerita = ({ news, relatedNews }) => {
    const shareUrl = window.location.href;
    const shareTitle = news.title;
    const relatedRef = useRef(null);

    const scrollRelated = (dir) => {
        if (relatedRef.current) {
            const scrollAmount = 260; // px, sesuaikan dengan lebar card
            relatedRef.current.scrollBy({
                left: dir === "right" ? scrollAmount : -scrollAmount,
                behavior: "smooth",
            });
        }
    };

    const shareToFacebook = () => {
        window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
            "_blank"
        );
    };

    const shareToTwitter = () => {
        window.open(
            `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`,
            "_blank"
        );
    };

    const shareToWhatsApp = () => {
        window.open(
            `https://wa.me/?text=${shareTitle}%20${shareUrl}`,
            "_blank"
        );
    };

    return (
        <>
            <Head title={news.title} />
            <div className="border-b border-gray-200 bg-gray-50">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/berita"
                        className="inline-flex items-center hover:text-blue-600 py-4"
                    >
                        <ArrowLeftIcon className="mr-2" size={20} />
                        Kembali ke Berita
                    </Link>
                </div>
            </div>

            <section className="bg-gray-50 pb-32">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex gap-8 mb-6 sm:text-lg">
                        <p>{dayjs(news.created_at).format("D MMMM YYYY")}</p>
                        <p>Akademik</p>
                    </div>

                    <h1 className="md:text-4xl text-3xl font-bold">
                        {news.title}
                    </h1>
                </div>
            </section>

            <section className="border-y border-gray-200">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 flex">
                    <div className="flex-1 md:border-r border-gray-200 md:pr-8 pb-12">
                        <img
                            src={
                                news.thumbnail.startsWith("https://")
                                    ? news.thumbnail
                                    : `/storage/${news.thumbnail}`
                            }
                            alt={news.title}
                            className="w-full h-auto object-cover rounded-lg mb-8 -mt-32"
                        />
                        <div
                            className="prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: news.content }}
                        />

                        <div className="flex items-center mt-12 gap-4 md:hidden">
                            <span className="text-gray-800 text-lg">
                                Bagikan
                            </span>

                            <button
                                onClick={shareToFacebook}
                                className="text-blue-600 hover:text-blue-800 cursor-pointer"
                            >
                                <FacebookIcon size={24} />
                            </button>

                            <div className="h-6 w-[1px] bg-gray-200" />

                            <button
                                onClick={shareToTwitter}
                                className="text-blue-400 hover:text-blue-600 cursor-pointer"
                            >
                                <TwitterIcon size={24} />
                            </button>

                            <div className="h-6 w-[1px] bg-gray-200" />

                            <button
                                onClick={shareToWhatsApp}
                                className="text-green-600 hover:text-green-800 cursor-pointer"
                            >
                                <MessageCircleIcon size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Share Buttons */}
                    <div className="shrink-0 w-full md:max-w-[284px] p-8 md:block hidden">
                        <h3 className="text-xl text-gray-800">Dibuat oleh</h3>
                        <div className="flex items-center gap-3 mt-3">
                            <div className="w-10 h-10 rounded-full bg-secondary"></div>
                            <div>
                                <p className="text-black text-sm">Admin SI</p>
                                <p className="text-primary text-sm">
                                    @admin_si
                                </p>
                            </div>
                        </div>

                        <div className="h-[1px] bg-gray-200 my-4 w-full" />

                        <span className="text-gray-800 text-lg">Bagikan:</span>
                        <div className="flex items-center mt-2">
                            <div className="h-6 w-[1px] bg-gray-200 mr-4" />

                            <button
                                onClick={shareToFacebook}
                                className="text-blue-600 hover:text-blue-800 cursor-pointer"
                            >
                                <FacebookIcon size={24} />
                            </button>

                            <div className="h-6 w-[1px] bg-gray-200 mx-4" />

                            <button
                                onClick={shareToTwitter}
                                className="text-blue-400 hover:text-blue-600 cursor-pointer"
                            >
                                <TwitterIcon size={24} />
                            </button>

                            <div className="h-6 w-[1px] bg-gray-200 mx-4" />

                            <button
                                onClick={shareToWhatsApp}
                                className="text-green-600 hover:text-green-800 cursor-pointer"
                            >
                                <MessageCircleIcon size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related News */}
            <section className="">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-3xl font-bold">Berita Terkait</h2>
                        <div className="flex gap-2">
                            <button
                                onClick={() => scrollRelated("left")}
                                className="rounded-full bg-gray-200 hover:bg-gray-300 p-2 flex items-center justify-center cursor-pointer"
                                aria-label="Scroll left"
                            >
                                <ChevronLeftIcon size={20} />
                            </button>
                            <button
                                onClick={() => scrollRelated("right")}
                                className="rounded-full bg-gray-200 hover:bg-gray-300 p-2 flex items-center justify-center cursor-pointer"
                                aria-label="Scroll right"
                            >
                                <ChevronRightIcon size={20} />
                            </button>
                        </div>
                    </div>
                    <div
                        className="relative pb-6 w-full"
                        ref={relatedRef}
                        style={{
                            overflowX: "scroll",
                            scrollbarWidth: "none", // Firefox
                            msOverflowStyle: "none", // IE/Edge
                        }}
                    >
                        <div className="flex gap-4">
                            {relatedNews.map((item) => (
                                <div
                                    key={item.id}
                                    className="shrink-0 w-[80vw] sm:w-[220px] md:w-[240px] lg:w-[280px]"
                                >
                                    <NewsCard news={item} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default DetailBerita;
