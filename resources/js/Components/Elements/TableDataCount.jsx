const TableDataCount = ({ data }) => {
    return (
        <div className="flex items-center">
            <p className="text-sm text-gray-700">
                Menampilkan <span className="font-medium">{data?.from}</span>{" "}
                sampai <span className="font-medium">{data?.to}</span> dari{" "}
                <span className="font-medium">{data?.total}</span> data
            </p>
        </div>
    );
};

export default TableDataCount;
