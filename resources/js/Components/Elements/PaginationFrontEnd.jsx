import { useState } from "react";

const PaginationFrontEnd = ({ data = [], itemsPerPage = 5, children }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil((data?.length || 0) / itemsPerPage);

    // Data yang ditampilkan sesuai halaman
    const paginatedData = data.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    if (totalPages <= 1)
        return children({ paginatedData, currentPage, totalPages });

    return (
        <>
            {children({ paginatedData, currentPage, totalPages })}
            <div className="flex items-center justify-between p-4">
                <span>
                    Menampilkan{" "}
                    {paginatedData.length
                        ? (currentPage - 1) * itemsPerPage + 1
                        : 0}{" "}
                    sampai {Math.min(currentPage * itemsPerPage, data.length)}{" "}
                    dari {data.length} data
                </span>
                <div className="flex gap-2 items-center">
                    <button
                        onClick={() =>
                            setCurrentPage((p) => Math.max(1, p - 1))
                        }
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="font-semibold">
                        {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() =>
                            setCurrentPage((p) => Math.min(totalPages, p + 1))
                        }
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    );
};

export default PaginationFrontEnd;
