import { Head, usePage } from "@inertiajs/react";
import ProfileCard from "../Components/DetailBlog/ProfileCard";
import CategoryCard from "../Components/DetailBlog/CategoryCard";
import MainContent from "../Components/DetailBlog/MainContent";
import BlogNews from "../Components/DetailBlog/BlogNews";

const DetailBlog = ({
    blog,
    categories,
    relatedBlogs,
    comments,
    replies,
    blogLikes,
}) => {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Detail Blog" />
            <section>
                <div className="mx-auto max-w-container md:py-8 py-4">
                    <div className="max-w-full px-2 sm:px-4 lg:px-6 xl:grid xl:grid-cols-4 xl:gap-5">
                        <div className="lg:grid lg:grid-cols-2 xl:col-span-3">
                            <div className="sm:w-auto lg:col-end-1">
                                <ProfileCard user={blog.user} />
                                <CategoryCard categories={categories} />
                            </div>
                            <MainContent
                                blog={blog}
                                comments={comments}
                                replies={replies}
                                auth={auth}
                                blogLikes={blogLikes}
                            />
                        </div>
                        <BlogNews relatedBlogs={relatedBlogs} />
                    </div>
                </div>
            </section>
        </>
    );
};

export default DetailBlog;
