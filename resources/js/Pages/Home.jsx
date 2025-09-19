import HeroSection from "../Components/HomePage/HeroSection";
import NewsSection from "../Components/HomePage/NewsSection";
import BlogSection from "../Components/HomePage/BlogSection";
import KataSambutanSection from "../Components/HomePage/KataSambutanSection";
import { Head } from "@inertiajs/react";

const Home = ({ blogs, news, banners, announcements }) => {
    return (
        <>
            <Head title="Beranda" />
            <HeroSection banners={banners} announcements={announcements} />
            <KataSambutanSection />
            <BlogSection data={blogs} />
            <NewsSection data={news} />
        </>
    );
};

export default Home;
