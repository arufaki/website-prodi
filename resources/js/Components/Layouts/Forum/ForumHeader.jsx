import { Link, router } from "@inertiajs/react";
import { User, LogOut, Settings, Search, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import InputField from "../../Elements/InputField";

const ForumHeader = ({ forumData }) => {
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const userDropdownRef = useRef(null);
    const userButtonRef = useRef(null);
    const searchRef = useRef(null);

    const handleUserButtonClick = (e) => {
        e.stopPropagation();
        setIsUserDropdownOpen((prev) => !prev);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.visit(`/forum/search/${searchQuery.trim()}`, {
                only: ["threads"],
            });
            setIsSearchOpen(false);
            setSearchQuery("");
        }
    };

    // Handle click outside
    useEffect(() => {
        function handleClickOutside(event) {
            // Jika klik bukan di dropdown atau tombol user, tutup dropdown
            if (
                userDropdownRef.current &&
                !userDropdownRef.current.contains(event.target) &&
                userButtonRef.current &&
                !userButtonRef.current.contains(event.target)
            ) {
                setIsUserDropdownOpen(false);
            }

            // Handle untuk search overlay
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target) &&
                !event.target.closest(".search-trigger")
            ) {
                setIsSearchOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = (e) => {
        e.preventDefault();
        router.post("/logout");
    };

    const handleMenuClick = (e, path) => {
        e.preventDefault();
        router.visit(path);
        setIsUserDropdownOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <nav className="py-3">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between">
                        {/* Logo dan Judul */}
                        <div
                            className={`flex items-center gap-2 transition-all duration-300 ${
                                isSearchOpen
                                    ? "opacity-0 w-0 overflow-hidden"
                                    : "opacity-100 w-auto"
                            }`}
                        >
                            <Link
                                href="/forum"
                                className="flex items-center gap-2"
                            >
                                <img
                                    src="/assets/images/logo/si-logo-no-text.png"
                                    alt="Logo"
                                    width={40}
                                    height={40}
                                    className="md:w-[80px] md:h-[80px]"
                                />
                                <p className="text-xl md:text-2xl font-bold text-gray-700">
                                    SI Forum
                                </p>
                            </Link>
                        </div>

                        {/* Desktop Search */}
                        <div className="hidden md:flex items-center gap-2 w-[600px]">
                            <form
                                onSubmit={handleSearch}
                                className="flex gap-2 w-full"
                            >
                                <InputField
                                    type="text"
                                    placeholder="Cari Forum..."
                                    className="w-full"
                                    defaultClassName="mb-0"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                />
                                <button
                                    type="submit"
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 my-1 rounded font-semibold transition-colors"
                                >
                                    <Search size={20} />
                                </button>
                            </form>
                        </div>


                        {/* Mobile Actions */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="search-trigger p-2 md:hidden text-gray-600 hover:text-blue-500 transition-colors"
                            >
                                <Search size={24} />
                            </button>

                            <div className="relative">
                                <button
                                    ref={userButtonRef}
                                    onClick={handleUserButtonClick}
                                    className="user-button bg-blue-500 hover:bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-white font-semibold cursor-pointer transition-colors"
                                >
                                    {forumData?.user?.avatar ? (
                                        <img
                                            src={forumData.user.avatar}
                                            alt="avatar"
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    ) : forumData?.user?.name ? (
                                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-700 text-white font-bold text-lg">
                                            {forumData.user.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </span>
                                    ) : (
                                        <User size={20} color="#000" />
                                    )}
                                </button>

                                {isUserDropdownOpen && (
                                    <div
                                        ref={userDropdownRef}
                                        className="absolute right-0 top-12 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
                                    >
                                        <div className="p-3 border-b border-gray-100">
                                            <p className="font-semibold text-gray-800">
                                                {forumData?.user?.name}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {forumData?.user?.email}
                                            </p>
                                        </div>
                                        <button
                                            onClick={(e) =>
                                                handleMenuClick(
                                                    e,
                                                    `/forum/profile/${forumData?.user?.id}`
                                                )
                                            }
                                            className="flex items-center gap-2 px-4 py-2.5 w-full text-gray-700 hover:bg-gray-50 transition-colors text-left"
                                        >
                                            <User size={16} />
                                            <span>Profil</span>
                                        </button>
                                        <button
                                            onClick={(e) =>
                                                handleMenuClick(
                                                    e,
                                                    "/forum/settings"
                                                )
                                            }
                                            className="flex items-center gap-2 px-4 py-2.5 w-full text-gray-700 hover:bg-gray-50 transition-colors text-left"
                                        >
                                            <Settings size={16} />
                                            <span>Setting</span>
                                        </button>
                                        <div className="border-t border-gray-100 my-1" />
                                        <button
                                            className="flex items-center gap-2 px-4 py-2.5 w-full text-gray-700 hover:bg-gray-50 text-left transition-colors"
                                            onClick={handleLogout}
                                        >
                                            <LogOut size={16} />
                                            <span>Log out</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Mobile Search Overlay */}
                    {isSearchOpen && (
                        <div
                            ref={searchRef}
                            className="absolute top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg z-50 md:hidden"
                        >
                            <form
                                onSubmit={handleSearch}
                                className="flex items-center gap-2 p-3"
                            >
                                <InputField
                                    type="text"
                                    placeholder="Cari Forum..."
                                    className="flex-1"
                                    defaultClassName="mb-0 bg-transparent"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors"
                                >
                                    <Search size={20} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsSearchOpen(false)}
                                    className="p-2 text-gray-600 hover:text-gray-800 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default ForumHeader;
