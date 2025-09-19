import { Link } from "@inertiajs/react";
import { Eye } from "react-feather";

const BlogNews = ({ relatedBlogs }) => {
    return (
        <div className="CardDetailBlog mx-auto max-w-container space-y-4">
            <div className="mx-auto max-w-container flex justify-between items-center mb-8">
                <h2 className="md:text-4xl text-3xl cursor-pointer">
                    <strong className="tracking-wide font-semibold">
                        Blog
                    </strong>{" "}
                    Terbaru
                </h2>
                <a
                    href="/blog"
                    className="px-3 py-1 flex items-center text-sm text-nowrap hover:underline transition duration-300"
                >
                    Blog lainnya
                </a>
            </div>
            <div className="sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-1 sm:gap-5 xl:gap-0">
                {relatedBlogs ? (
                    relatedBlogs?.map((blog, index) => (
                        <Link
                            href={`/blog/${blog.slug}`}
                            className="bg-gray-100 mb-5 pb-1 rounded-2xl"
                            key={index}
                        >
                            <div className="p-3 cursor-pointer">
                                <img
                                    src={
                                        blog.thumbnail.startsWith("https://")
                                            ? blog.thumbnail
                                            : `/storage/${blog.thumbnail}`
                                    }
                                    alt={blog.title}
                                    className="w-full rounded-2xl h-26 sm:h-30 md:h-34 lg:h-34 object-cover"
                                />
                            </div>
                            <div className="p-1 mx-5 mb-3 flex items-center justify-between">
                                <div className="p-1 bg-red-100 rounded-2xl">
                                    <p className="px-3 text-red-500 text-xs font-bold tracking-wider uppercase">
                                        {blog.category.name}
                                    </p>
                                </div>
                                <div className="flex flex-row justify-between ml-auto space-x-1">
                                    <div className="flex mr-2 sm:mr-6">
                                        <Eye className="text-gray-500" />
                                        <p className="ml-3 text-base font-semibold">
                                            120K
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-base font-semibold mx-5 mb-5 cursor-pointer hover:underline transition duration-300">
                                {blog.title}
                            </p>
                        </Link>
                    ))
                ) : (
                    <p>Tidak ada berita baru...</p>
                )}
            </div>
        </div>
    );
};

export default BlogNews;
