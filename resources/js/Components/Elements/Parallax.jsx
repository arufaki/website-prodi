import { useEffect, useState } from "react";
import InputField from "./InputField";

const Parallax = ({ img, title, subtitle, search, onSearch, searchValue }) => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div className="relative h-[70vh] overflow-hidden">
                <div
                    className="absolute inset-0 w-full h-full"
                    style={{
                        transform: `translateY(${scrollY * 0.5}px)`,
                        transition: "transform 0.1s ease-out",
                    }}
                >
                    <img
                        src={img}
                        alt="Background"
                        className="w-full h-full object-cover object-bottom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 to-blue-800/70" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                    <h1 className="text-4xl md:text-6xl text-center font-bold text-white drop-shadow-lg mb-6 w-full max-w-2xl mx-auto">
                        {title}
                    </h1>
                    {search ? (
                        <div className="w-full max-w-2xl mx-auto mb-2">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Cari Pengumuman"
                                    className="w-full rounded-lg py-3 pl-5 pr-12 bg-white text-gray-700 text-base shadow focus:outline-none focus:ring-2 focus:ring-blue-300"
                                    value={searchValue || ""}
                                    onChange={(e) =>
                                        onSearch && onSearch(e.target.value)
                                    }
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                        />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    ) : null}
                    {subtitle && (
                        <p className="text-xl md:text-2xl text-white font-medium drop-shadow mt-2">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
        </>
    );
};

export default Parallax;
