import React from "react";
import { Building2 } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/id";

// Mengaktifkan plugin relativeTime dan set locale ke Indonesia
dayjs.extend(relativeTime);
dayjs.locale("id");

const getCategoryColor = (category) => {
    const colors = {
        developer: "#4F46E5",
        design: "#F59E42",
        data_analyst: "#06B6D4",
        it_support: "#10B981",
        quality_assurance: "#8B5CF6",
        business_analyst: "#EC4899",
        project_management: "#F43F5E",
        product_management: "#14B8A6",
        software_engineering: "#6366F1",
    };
    return colors[category] || "#4F46E5";
};

const getTimeAgo = (dateString) => {
    return dayjs(dateString).fromNow();
};

const JobCard = ({
    id,
    title,
    company,
    company_logo,
    location,
    work_location,
    employment_type,
    category,
    posted_at,
    description,
    link,
    onClick,
}) => {
    return (
        <div
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition cursor-pointer"
            onClick={onClick}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    {company_logo ? (
                        <img
                            src={company_logo}
                            alt={company}
                            className="w-12 h-12 rounded-lg object-cover border"
                        />
                    ) : (
                        <div className="w-12 h-12 rounded-lg border flex items-center justify-center bg-gray-50">
                            <Building2 className="w-6 h-6 text-gray-400" />
                        </div>
                    )}
                    <div>
                        <h3 className="font-semibold text-gray-800">
                            {company}
                        </h3>
                        <p className="text-sm text-gray-500">{location}</p>
                    </div>
                </div>
                <span
                    className="px-2 py-1 text-xs font-medium rounded-full"
                    style={{
                        backgroundColor: `${getCategoryColor(category)}20`,
                        color: getCategoryColor(category),
                    }}
                >
                    {category.replace("_", " ")}
                </span>
            </div>

            <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                {title}
            </h2>

            <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                    {employment_type}
                </span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                    {work_location}
                </span>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{getTimeAgo(posted_at)}</span>
                {link && (
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-blue-600 hover:underline"
                    >
                        Lihat Detail
                    </a>
                )}
            </div>
        </div>
    );
};

export default JobCard;
