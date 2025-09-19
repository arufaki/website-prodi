import { Head } from "@inertiajs/react";
import DashboardLayout from "../../Components/Layouts/User/DashboardLayout";
import BlogMahasiswaList from "../../Components/User/Blog/BlogMahasiswaList";

const BlogMahasiswa = ({ blogs, categoriesAll, tagsAll, auth }) => {
    return (
        <>
            <Head title="Blog Mahasiswa" />
            <div className="p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    Blog Mahasiswa
                </h1>
                <BlogMahasiswaList
                    blogs={blogs}
                    categoriesAll={categoriesAll}
                    tagsAll={tagsAll}
                    auth={auth}
                />
            </div>
        </>
    );
};

export default BlogMahasiswa;
