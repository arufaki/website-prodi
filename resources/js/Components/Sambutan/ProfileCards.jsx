import { Link } from "@inertiajs/react";
import { ChevronRight } from "react-feather";

const ProfileCards = ({
    sectionTitle = "Tentang Sistem Informasi UMRI Lainnya",
    cards = [],
}) => {
    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
                {sectionTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                            {card.title}
                        </h3>
                        <p className="text-gray-600 mb-6">{card.description}</p>
                        <Link
                            href={card.link}
                            className="text-blue-500 hover:text-blue-700 font-medium inline-flex items-center"
                        >
                            Selengkapnya
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfileCards;
