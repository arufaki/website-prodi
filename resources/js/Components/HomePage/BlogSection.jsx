import { Link } from "@inertiajs/react";
import BlogCard from "../Blog/BlogCard";

const BlogSection = ({ data }) => {
    return (
        <section>
            <div className="md:pt-12 pt-6">
                <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h2 className="md:text-4xl text-3xl font-semibold">
                        Blog Terbaru
                    </h2>
                    <Link
                        href="/blog"
                        className="px-3 py-1 flex items-center border border-dark rounded-full text-sm text-nowrap hover:bg-dark hover:text-white transition duration-300"
                    >
                        Blog lainnya
                    </Link>
                </div>

                {/* Wrapper dengan overflow auto */}
                <div className="relative overflow-x-auto md:pb-12 pb-6">
                    <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 mt-6 flex gap-6">
                        {data.map((blog, index) => (
                            <BlogCard
                                key={index}
                                link={`/blog/${blog.slug}`}
                                style="shrink-0 lg:w-[380px] md:w-[350px] w-[320px]"
                                title={blog.title}
                                content={blog.content}
                                author={blog.author}
                                date={blog.date}
                                category={blog.category}
                                image={blog.thumbnail}
                            />
                            // <Link
                            //     href={"/blog/" + blog.slug}
                            //     key={blog.id}
                            //     className="shrink-0 lg:w-[380px] md:w-[350px] w-[320px] p-4 rounded-2xl bg-gray-50 hover:bg-dark transition duration-300 group"
                            // >
                            //     <div className="relative w-full h-44 rounded-xl overflow-hidden">
                            //         <img
                            //             src={
                            //                 blog.thumbnail.startsWith(
                            //                     "https://"
                            //                 )
                            //                     ? blog.thumbnail
                            //                     : `/storage/${blog.thumbnail}`
                            //             }
                            //             alt={blog.title}
                            //             className="w-full h-full object-cover object-center"
                            //         />
                            //         <span className="absolute top-0 left-2 bg-primary text-white px-3 py-1 text-xs rounded-full mt-3 inline-block">
                            //             {blog.category}
                            //         </span>
                            //     </div>
                            //     <h3 className="mt-3 text-xl font-semibold line-clamp-2 group-hover:text-white transition duration-300">
                            //         {blog.title}
                            //     </h3>
                            //     <p className="text-gray-500 group-hover:text-gray-200 transition duration-300 line-clamp-3 md:text-base text-sm mt-2">
                            //         {blog.content}
                            //     </p>
                            // </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
