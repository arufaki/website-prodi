import { Search } from "react-feather";
import BlogCard from "../Components/Blog/BlogCard";
import { useEffect, useState } from "react";
import { Head } from "@inertiajs/react";
import SearchBar from "../Components/Elements/SearchBar";

const Blog = ({ blogs, categories, tags }) => {
    const [selectedCategory, setSelectedCategory] = useState("View all");
    const [searchQuery, setSearchQuery] = useState("");
    const [tempQuery, setTempQuery] = useState("");

    // Filter berdasarkan kategori
    const filteredByCategory =
        selectedCategory === "View all"
            ? blogs
            : blogs.filter((blog) => blog.category?.name === selectedCategory);

    // Filter berdasarkan search query (hanya jalan setelah klik tombol)
    const filteredBlogs = filteredByCategory.filter((blog) =>
        blog.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Handle submit search
    const handleSubmit = (e) => {
        e.preventDefault();
        setSearchQuery(tempQuery);
    };

    useEffect(() => {
        if (selectedCategory === "View all") {
            setSearchQuery("");
            setTempQuery("");
        }
    }, [selectedCategory]);

    return (
        <>
            <Head title="Blog" />
            <section className="px-4 min-[720px]:px-8 max-w-container mx-auto">
                <div className="min-[475px]:mt-10 min-[475px]:mb-8">
                    <div className="min-[475px]:flex min-[475px]:flex-row min-[475px]:items-center min-[475px]:justify-between w-full min-[475px]:mb-2">
                        <div>
                            <h1 className="text-2xl font-semibold mb-4 mt-8 min-[475px]:mb-0 min-[475px]:mt-0 min-[475px]:flex-[1_0_50%] min-[475px]:text-3xl">
                                Blog Mahasiswa
                            </h1>
                            <SearchBar
                                onSubmit={handleSubmit}
                                placeholder="Search..."
                                value={tempQuery}
                                onChange={(e) => setTempQuery(e.target.value)}
                            />
                        </div>
                        <p className="pb-4 min-[475px]:pb-0 min-[475px]:flex-initial max-w-[310px] sm:block hidden">
                            New product features, the latest in technology,
                            solutions, and updates.
                        </p>
                    </div>
                </div>

                <div className="py-4 overflow-x-auto scrollbar-hide mb-3 min-[960px]:border-b border-b-gray-300">
                    <ul className="flex space-x-6 min-w-max">
                        <li
                            key="View all"
                            className={`font-normal cursor-pointer ${
                                selectedCategory === "View all"
                                    ? "text-blue-600 font-semibold"
                                    : ""
                            }`}
                            onClick={() => setSelectedCategory("View all")}
                        >
                            View all
                        </li>
                        {categories.map((category) => (
                            <li
                                key={category.id}
                                className={`font-normal cursor-pointer ${
                                    selectedCategory === category.name
                                        ? "text-blue-600 font-semibold"
                                        : ""
                                }`}
                                onClick={() =>
                                    setSelectedCategory(category.name)
                                }
                            >
                                {category.name}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:gap-6 gap-4 mb-12 mt-8">
                    {filteredBlogs.length > 0 ? (
                        filteredBlogs.map((blog, index) => (
                            <BlogCard
                                key={index}
                                link={`/blog/${blog.slug}`}
                                title={blog.title}
                                content={blog.content}
                                author={blog.user}
                                date={blog.date}
                                category={blog.category?.name}
                                image={blog.thumbnail}
                            />
                        ))
                    ) : (
                        <p className="text-center col-span-3">
                            Tidak ada postingan tersedia...
                        </p>
                    )}
                </div>
            </section>
        </>
    );
};

export default Blog;
