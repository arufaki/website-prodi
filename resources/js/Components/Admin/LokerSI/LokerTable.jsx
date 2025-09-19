import { Edit, Eye, Trash2 } from "lucide-react";

const LokerTable = ({
    jobVacancies,
    handleEdit,
    handleDelete,
    handleShowDetail,
    auth,
}) => {
    return (
        <div className="relative overflow-x-auto sm:rounded-lg">
            <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                    <tr>
                        <th scope="col" className="px-6 py-3">
                            Title
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Location
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Work Location
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Employment Type
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Company
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Posted At
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Aksi
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {Array.isArray(jobVacancies) && jobVacancies.length > 0 ? (
                        jobVacancies.map((job, idx) => (
                            <tr
                                key={job.id || idx}
                                className="bg-white border-b border-gray-100 text-center"
                            >
                                <td className="px-6 py-4">{job.title}</td>
                                <td className="px-6 py-4">{job.location}</td>
                                <td className="px-6 py-4">
                                    {job.work_location}
                                </td>
                                <td className="px-6 py-4">
                                    {job.employment_type}
                                </td>
                                <td className="px-6 py-4 flex items-center justify-center gap-2">
                                    {job.company_logo && (
                                        <img
                                            src={job.company_logo}
                                            alt="logo"
                                            className="w-8 h-8 rounded-full object-cover"
                                        />
                                    )}
                                    <span>{job.company}</span>
                                </td>
                                <td className="px-6 py-4">
                                    {job.posted_at
                                        ? job.posted_at.split(" ")[0]
                                        : "-"}
                                </td>
                                <td className="px-6 py-4 flex justify-center space-x-3">
                                    <button
                                        className="text-green-600 hover:underline cursor-pointer"
                                        onClick={() => handleShowDetail(job)}
                                    >
                                        <Eye />
                                    </button>
                                    <button
                                        className={`text-blue-600 hover:underline cursor-pointer ${
                                            !auth.permissions.includes(
                                                "edit loker"
                                            )
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleEdit({
                                                id: job.id || "",
                                                title: job.title || "",
                                                location: job.location || "",
                                                work_location:
                                                    job.work_location || "",
                                                category: job.category || "",
                                                employment_type:
                                                    job.employment_type || "",
                                                company: job.company || "",
                                                link: job.link || "",
                                                description:
                                                    job.description || "",
                                            })
                                        }
                                        disabled={
                                            !auth.permissions.includes(
                                                "edit loker"
                                            )
                                        }
                                    >
                                        <Edit />
                                    </button>
                                    <button
                                        className={`text-red-600 hover:underline cursor-pointer ${
                                            !auth.permissions.includes(
                                                "delete loker"
                                            )
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleDelete(
                                                job.id,
                                                "/admin/job-vacancy/"
                                            )
                                        }
                                        disabled={
                                            !auth.permissions.includes(
                                                "delete loker"
                                            )
                                        }
                                    >
                                        <Trash2 />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={7}
                                className="text-center py-6 text-gray-400"
                            >
                                Belum ada data lowongan.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default LokerTable;
