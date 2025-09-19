import { Head, Link } from "@inertiajs/react";
import { Bar, Pie } from "react-chartjs-2";
import { useState } from "react";
import ChartSection from "../../Components/Admin/Dashboard/ChartSection";
import {
    Chart as ChartJS,
    ArcElement,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    ArcElement,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
);

const Dashboard = ({
    threads,
    tracerstudies,
    kp,
    kritikSaran,
    structural,
    chartTracerStudyAlumni,
    chartTracerStudyEmployer,
}) => {
    const [showAllAlumniCharts, setShowAllAlumniCharts] = useState(false);
    const [showAllEmployerCharts, setShowAllEmployerCharts] = useState(false);
    const [selectedAlumniQuestion, setSelectedAlumniQuestion] = useState("all");
    const [selectedEmployerQuestion, setSelectedEmployerQuestion] =
        useState("all");

    const renderChart = (item, index) => {
        const chartData = {
            labels: item.labels,
            datasets: [
                {
                    label: "Jumlah Responden",
                    data: item.data,
                    backgroundColor: [
                        "#3b82f6",
                        "#10b981",
                        "#f59e0b",
                        "#ef4444",
                        "#8b5cf6",
                        "#0ea5e9",
                        "#ec4899",
                    ],
                },
            ],
        };
        const options = {
            responsive: true,
            plugins: {
                legend: { position: "top" },
            },
        };
        return item.input_type === "select" ? (
            <Pie data={chartData} options={options} />
        ) : (
            <Bar data={chartData} options={options} />
        );
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="grid lg:grid-cols-5 grid-cols-2 gap-4">
                <Link
                    href="/admin/forum-thread"
                    className="col-span-1 w-full bg-primary/10 rounded-lg p-6 text-black shadow-xl"
                >
                    <h1 className="xs:text-5xl text-4xl font-bold">
                        {threads.length}
                    </h1>
                    <p className="font-medium xs:text-lg text-base mt-2">
                        Forum Pending
                    </p>
                </Link>
                <Link
                    href="/admin/tracerstudy"
                    className="col-span-1 w-full bg-primary/10 rounded-lg p-6 text-black shadow-xl"
                >
                    <h1 className="xs:text-5xl text-4xl font-bold">
                        {tracerstudies.length}
                    </h1>
                    <p className="font-medium xs:text-lg text-base mt-2">
                        Tracer Study Submitting
                    </p>
                </Link>
                <Link
                    href="/admin/ruang-mahasiswa"
                    className="col-span-1 w-full bg-primary/40 rounded-lg p-6 text-black shadow-xl"
                >
                    <h1 className="xs:text-5xl text-4xl font-bold">
                        {kp.length}
                    </h1>
                    <p className="font-medium xs:text-lg text-base mt-2">
                        Kerja Praktek Pending Accept
                    </p>
                </Link>

                <Link
                    href="/admin/kritik-saran"
                    className="col-span-1 w-full bg-primary/70 rounded-lg p-6 text-white shadow-xl"
                >
                    <h1 className="xs:text-5xl text-4xl font-bold">
                        {kritikSaran.length}
                    </h1>
                    <p className="font-medium xs:text-lg text-base mt-2">
                        Total Kritik & Saran
                    </p>
                </Link>
                <Link
                    href="/admin/struktural"
                    className="col-span-1 w-full bg-primary rounded-lg p-6 text-white shadow-xl"
                >
                    <h1 className="xs:text-5xl text-4xl font-bold">
                        {structural.length}
                    </h1>
                    <p className="font-medium xs:text-lg text-base mt-2">
                        Total Struktural
                    </p>
                </Link>
            </div>

            <ChartSection
                title="Tracer Study Alumni"
                chartData={chartTracerStudyAlumni}
                selectedQuestion={selectedAlumniQuestion}
                setSelectedQuestion={setSelectedAlumniQuestion}
                showAllCharts={showAllAlumniCharts}
                setShowAllCharts={setShowAllAlumniCharts}
                renderChart={renderChart}
            />

            <ChartSection
                title="Tracer Study Perusahaan"
                chartData={chartTracerStudyEmployer}
                selectedQuestion={selectedEmployerQuestion}
                setSelectedQuestion={setSelectedEmployerQuestion}
                showAllCharts={showAllEmployerCharts}
                setShowAllCharts={setShowAllEmployerCharts}
                renderChart={renderChart}
            />
        </>
    );
};

export default Dashboard;
