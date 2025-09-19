import { useState } from "react";
import { ChevronDown } from "react-feather";

const CategorySidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const categories = [
        "Akademik",
        "Kampus",
        "Mahasiswa",
        "Penelitian",
        "Pengabdian",
        "Prestasi",
    ];

    return (
        <>
            {/* Mobile Dropdown */}
            {/* <div className="flex flex-col gap-5 md:hidden bg-gray-100 p-5 rounded-2xl mb-5">
                <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <h1 className="font-semibold text-xl">Kategori</h1>
                    <ChevronDown
                        className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                        }`}
                    />
                </div>

                {isOpen && (
                    <div className="mt-5">
                        {categories.map((category, index) => (
                            <div
                                key={index}
                                className={`mb-5 border-b border-gray-300 pb-1`}
                            >
                                <a
                                    href="#"
                                    className={`relative inline-block text-black hover:text-blue-600 transition-colors duration-300
                after:content-[''] after:absolute after:left-0 after:bottom-[-1px] after:h-[2px]
                after:w-0 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full`}
                                >
                                    {category}
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </div> */}

            {/* Desktop Static */}
            <div className="flex gap-5 py-4 mr-4">
                {categories.map((category, index) => (
                    <div key={index} className={``}>
                        <a
                            href="#"
                            className="md:text-base text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors duration-300"
                        >
                            {category}
                        </a>
                    </div>
                ))}
            </div>
        </>
    );
};

export default CategorySidebar;
