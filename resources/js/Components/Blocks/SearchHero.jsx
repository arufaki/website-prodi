import { Loader2, SearchIcon } from "lucide-react";
import React from "react";

export default function SearchHero({
    title,
    placeholder,
    searchQuery,
    setSearchQuery,
    isSearching,
}) {
    return (
        <section className="relative w-full bg-primary">
            <div className="md:h-[300px] h-[250px]  container mx-auto px-4 flex flex-col items-center justify-center">
                <h1 className="text-white md:text-4xl text-3xl font-bold text-center">
                    {title}
                </h1>

                <div className="flex items-end justify-center mt-5 w-full">
                    <div className="w-full max-w-[550px] flex items-center gap-2 border-[3px] border-white rounded-full">
                        <input
                            type="text"
                            placeholder={placeholder}
                            className="flex-1 rounded-full outline-none pl-8 py-[18px] font-normal md:text-base text-sm text-white bg-transparent placeholder-white"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />

                        <div className="shrink-0">
                            <button className="rounded-full p-[18px] font-normal md:text-base text-sm text-white bg-transparent">
                                {isSearching ? (
                                    <Loader2 className="animate-spin" />
                                ) : (
                                    <SearchIcon />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
