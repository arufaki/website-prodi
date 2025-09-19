import { Head } from "@inertiajs/react";
import "../../../css/content.css";
import BlogCategory from "../../Components/Admin/Blog/BlogCategory";
import Blogs from "../../Components/Admin/Blog/Blogs";
import BlogTag from "../../Components/Admin/Blog/BlogTag";

const AdminBlog = ({ blogs, categories, tags, categoriesAll, tagsAll, auth }) => {
    return (
        <>
            <Head title="Blog" />
            <Blogs blogs={blogs} categoriesAll={categoriesAll} tagsAll={tagsAll} auth={auth} />
            <BlogCategory categories={categories} auth={auth} />
            <BlogTag tags={tags} auth={auth} />
        </>
    );
};

export default AdminBlog;
