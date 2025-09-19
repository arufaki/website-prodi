import { Head } from "@inertiajs/react";
import CategorySidebar from "../Components/Berita/CategorySidebar";
import TopNews from "../Components/Berita/TopNews";
import NewsGrid from "../Components/Berita/NewsGrid";
import { useState, useEffect } from "react";
import Pagination from "../Components/Elements/Pagination";
import Breadcrumb from "../Components/Blocks/Breadcrumb";
import { useDebounce } from "../hooks/useDebounce";
import SearchHero from "../Components/Blocks/SearchHero";

const Berita = ({ news, topNews }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredNews, setFilteredNews] = useState(news.data);
    const [isSearching, setIsSearching] = useState(false);
    const debouncedSearch = useDebounce(searchQuery, 500);

    useEffect(() => {
        setIsSearching(true);

        const timeout = setTimeout(() => {
            const filtered = news.data.filter((item) =>
                item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
            );
            setFilteredNews(filtered);
            setIsSearching(false);
        }, 200);

        return () => clearTimeout(timeout);
    }, [debouncedSearch]);

    return (
        <>
            <Head title="Berita" />

            <SearchHero
                title="Berita"
                placeholder="Cari berita..."
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                isSearching={isSearching}
            />
            <Breadcrumb breadcrumb={{ url: "/berita", label: "Berita" }} />

            <section className="overflow-x-hidden">
                <div className="border-b border-gray-200">
                    <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 flex">
                        <div className="flex-1 overflow-x-auto">
                            <CategorySidebar />
                        </div>

                        <div className="w-full md:max-w-[284px] shrink-0 border-l border-gray-200 pl-4 hidden md:flex items-center">
                            <h1 className="text-2xl font-semibold">
                                Berita Terpopuler
                            </h1>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
                    <div className="md:flex overflow-hidden">
                        <div className="flex-1 overflow-y-scroll max-h-[calc(100vh-5rem)] pt-4">
                            <NewsGrid news={filteredNews} />

                            {/* Pagination */}
                            <div className="flex justify-center mb-8">
                                {news.links && news.links.length > 1 && (
                                    <Pagination data={news} />
                                )}
                            </div>
                        </div>

                        <div className="md:block hidden w-full md:max-w-[284px] md:shrink-0 border-l border-gray-200 pl-4">
                            <TopNews news={topNews} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Berita;
