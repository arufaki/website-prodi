import { Head, usePage } from "@inertiajs/react";
import newLogoSI from "/public/assets/images/logo/si-logo-no-text.png";
import { Header } from "./Header";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { toast, Toaster } from "sonner";
import { useEffect } from "react";

export default function Layout({ children }) {
    const { flash } = usePage().props;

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
    return (
        <>
            <Head>
                <link
                    rel="shortcut icon"
                    href={newLogoSI}
                    type="image/x-icon"
                />
            </Head>

            <Header />
            <Navbar />
            <main className="">{children}</main>
            <Footer />
            <Toaster closeButton richColors />
        </>
    );
}
