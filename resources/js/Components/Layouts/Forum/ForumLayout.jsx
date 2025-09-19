import { Head, usePage } from "@inertiajs/react";
import { toast, Toaster } from "sonner";
import LogoSI from "../../../../../public/assets/images/logo/logo-si.png";
import ForumHeader from "./ForumHeader";
import ForumNavbar from "./ForumNavbar";
import { useEffect, useState } from "react";

const ForumLayout = ({ children }) => {
    const { flash, forumData } = usePage().props;
    const location = usePage().url;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Cek apakah URL saat ini adalah settings atau profile
    const shouldHideNavbar =
        location.includes("/forum/settings") ||
        location.includes("/forum/profile");

    useEffect(() => {
        if (flash?.default) {
            toast(flash.default);
        }

        if (flash?.title && flash?.description) {
            toast.message(flash.title, {
                description: flash.description,
            });
        }

        if (flash?.success) {
            toast.success(flash.success);
        }

        if (flash?.error) {
            toast.error(flash.error);
        }

        if (flash?.warning) {
            toast.warning(flash.warning);
        }

        if (flash?.info) {
            toast.info(flash.info);
        }
    }, [flash]);

    // Tutup sidebar saat route berubah
    useEffect(() => {
        setIsSidebarOpen(false);
    }, [location]);

    return (
        <>
            <Head title="Forum">
                <link rel="shortcut icon" href={LogoSI} type="image/x-icon" />
            </Head>
            <ForumHeader
                forumData={forumData}
                onMenuClick={() => setIsSidebarOpen(true)}
            />
            <div className="container mx-auto flex gap-8 px-4 py-8">
                {!shouldHideNavbar && (
                    <ForumNavbar
                        forumData={forumData}
                        isOpen={isSidebarOpen}
                        onClose={() => setIsSidebarOpen(false)}
                    />
                )}
                <main className={`${shouldHideNavbar ? "w-full" : "flex-1"}`}>
                    {children}
                </main>
            </div>
            <Toaster closeButton richColors />
        </>
    );
};

export default ForumLayout;
