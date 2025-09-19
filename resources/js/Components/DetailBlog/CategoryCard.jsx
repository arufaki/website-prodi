import { useState } from "react";
import { ChevronDown } from "react-feather";
import { Link } from "@inertiajs/react";

const CategoryCard = ({ categories }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="mb-5">
            {/* dropdown */}
            <div className="block lg:hidden p-5 py-6 bg-gray-100 rounded-2xl mr-6">
                <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <h3 className="font-semibold">Kategori</h3>
                    <ChevronDown
                        className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : "rotate-0"
                        }`}
                    />
                </div>

                {isOpen && (
                    <div className="mt-4">
                        {categories.map((category) => (
                            <Link
                                key={category}
                                className="block hover:text-primary text-gray-400 text-sm mb-4"
                                href="/blog"
                            >
                                {category}
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* desktop */}
            <div className="hidden lg:block p-5 py-6 bg-gray-100 rounded-2xl mr-6">
                <h3 className="font-semibold mb-8">Kategori</h3>
                <div>
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            className="block hover:text-primary text-gray-400 text-sm mb-5"
                            href="/blog"
                        >
                            {category.name}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoryCard;
