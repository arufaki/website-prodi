import { Link } from "@inertiajs/react";

const Pagination = ({ data }) => {
    return (
        <div className="flex items-center space-x-2">
            {data?.links?.map((link, index) => {
                return (
                    <Link
                        key={index}
                        href={link.url || "#"}
                        className={`px-3 py-1 rounded-md text-sm ${
                            link.active
                                ? "bg-blue-600 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                        dangerouslySetInnerHTML={{
                            __html: link.label,
                        }}
                    />
                );
            })}
        </div>
    );
};

export default Pagination;
