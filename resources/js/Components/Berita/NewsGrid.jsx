import NewsCard from "./NewsCard";

const NewsGrid = ({ news }) => {
    return (
        <div className="w-full grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4 -mx-2">
            {news.map((top) => (
                <NewsCard news={top} key={top.id} />
            ))}
        </div>
    );
};

export default NewsGrid;
