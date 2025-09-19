import React from "react";
import DashboardChart from "./DashboardChart";

const ChartSection = ({
    title,
    chartData,
    selectedQuestion,
    setSelectedQuestion,
    showAllCharts,
    setShowAllCharts,
    renderChart,
}) => {
    // Filter chart berdasarkan pertanyaan yang dipilih
    const getFilteredCharts = () => {
        if (selectedQuestion === "all") {
            return showAllCharts ? chartData : chartData.slice(0, 4);
        }
        return chartData.filter(
            (_, index) => index === parseInt(selectedQuestion)
        );
    };
    const filteredCharts = getFilteredCharts();

    return (
        <div className="my-12">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{title}</h2>
                <div className="flex gap-2 items-center">
                    <select
                        value={selectedQuestion}
                        onChange={(e) => setSelectedQuestion(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        <option value="all">Semua Pertanyaan</option>
                        {chartData.map((item, index) => (
                            <option key={index} value={index}>
                                {item.question.length > 50
                                    ? item.question.substring(0, 50) + "..."
                                    : item.question}
                            </option>
                        ))}
                    </select>
                    {selectedQuestion === "all" && chartData.length > 4 && (
                        <button
                            onClick={() => setShowAllCharts(!showAllCharts)}
                            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
                        >
                            {showAllCharts
                                ? "Sembunyikan"
                                : `Lihat Semua (${chartData.length})`}
                        </button>
                    )}
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {filteredCharts.map((item, index) => (
                    <DashboardChart
                        key={index}
                        item={item}
                        index={index}
                        renderChart={renderChart}
                    />
                ))}
            </div>
            {selectedQuestion === "all" &&
                !showAllCharts &&
                chartData.length > 4 && (
                    <div className="text-center mt-4 text-gray-600">
                        Menampilkan 4 dari {chartData.length} chart
                    </div>
                )}
        </div>
    );
};

export default ChartSection;
