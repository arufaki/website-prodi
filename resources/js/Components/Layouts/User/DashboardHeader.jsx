import { useState, useEffect, useRef } from "react";
import { Link, router } from "@inertiajs/react";
import { LogOut, Settings } from "lucide-react";

const DashboardHeader = ({ user }) => {
    const [menuVisible, setMenuVisible] = useState(false);
    const menuRef = useRef(null); // Referensi untuk elemen menu
    const profileRef = useRef(null); // Referensi untuk elemen gambar profil

    const handleLogout = () => {
        router.post("/logout");
    };

    const toggleMenu = () => {
        setMenuVisible((prevState) => !prevState);
    };

    // Fungsi untuk mendapatkan inisial dari nama
    const getInitials = (name) => {
        if (!name) return "U";
        const words = name.trim().split(" ");
        if (words.length === 1) {
            return words[0].charAt(0).toUpperCase();
        }
        return (
            words[0].charAt(0) + words[words.length - 1].charAt(0)
        ).toUpperCase();
    };

    // Menangani klik di luar elemen profil dan menu
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                menuVisible &&
                menuRef.current &&
                !menuRef.current.contains(event.target) &&
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setMenuVisible(false); // Menyembunyikan menu jika klik di luar
            }
        };

        // Menambahkan event listener saat komponen di-mount
        document.addEventListener("mousedown", handleClickOutside);

        // Menghapus event listener saat komponen di-unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuVisible]);

    return (
        <div className="h-16 shadow-md flex items-center justify-end px-6">
            <div
                className="w-8 h-8 rounded-full bg-gray-300 cursor-pointer relative"
                ref={profileRef}
                onClick={toggleMenu} // Menangani klik pada gambar profil
            >
                {user?.avatar ? (
                    <img
                        src={user.avatar}
                        alt="Profile"
                        className="h-full w-full rounded-full bg-cover bg-center object-cover"
                    />
                ) : (
                    <div className="h-full w-full rounded-full bg-blue-500 flex items-center justify-center text-white font-medium text-sm">
                        {getInitials(user?.name)}
                    </div>
                )}

                {/* Menu Logout */}
                {menuVisible && (
                    <div
                        ref={menuRef} // Menambahkan referensi pada menu
                        className="absolute shadow-dropdown max-w-[200px] z-10 top-full mx-auto h-auto gap-y-1 transform lg:w-screen right-0 bg-white rounded-md overflow-hidden transition ease-out duration-300 opacity-100 translate-y-0 visible text-nowrap"
                    >
                        <div className="px-4 py-2">
                            <p className="text-sm">{user?.name}</p>
                            <p className="text-xs text-gray-400">
                                {user?.email}
                            </p>
                        </div>
                        <hr className="border-gray-100 h-0 border-b rounded-full" />
                        <div className="mt-0.5">
                            <Link
                                href="/forum/settings"
                                className="flex items-center gap-2 px-4 py-2.5 w-full text-gray-700 hover:bg-primary hover:text-white transition-colors text-left"
                            >
                                <Settings size={16} />
                                <span>Setting</span>
                            </Link>
                        </div>
                        <div className="mt-0.5">
                            <button
                                type="submit"
                                onClick={handleLogout}
                                className="flex items-center gap-2 w-full text-sm px-4 py-2 text-gray-700 hover:bg-primary font-medium hover:text-white transition duration-100 text-left cursor-pointer"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardHeader;
