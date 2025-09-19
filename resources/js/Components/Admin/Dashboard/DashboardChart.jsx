import React from "react";

const DashboardChart = ({ item, index, renderChart }) => {
    return (
        <div key={index} className="bg-white p-4 rounded-xl shadow-md">
            <p className="text-base font-normal mb-4 text-center h-16 flex items-center justify-center">
                {item.question}
            </p>
            {renderChart(item, index)}
        </div>
    );
};

export default DashboardChart;
