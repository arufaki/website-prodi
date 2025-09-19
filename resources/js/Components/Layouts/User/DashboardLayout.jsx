import { Head, usePage } from "@inertiajs/react";
import DashboardSidebar from "./DashboardSidebar";
import LogoSI from "/public/assets/images/logo/logo-si.png";
import newLogoSI from "/public/assets/images/logo/si-logo-no-text.png";
import { Toaster } from "sonner";
import { useEffect } from "react";
import { toast } from "sonner";
import DashboardHeader from "./DashboardHeader";

const DashboardLayout = ({ children }) => {
    const { flash, auth } = usePage().props;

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
            <Head title="User Dashboard">
                <link
                    rel="shortcut icon"
                    href={newLogoSI}
                    type="image/x-icon"
                />
            </Head>
            <div className="flex overflow-hidden">
                <DashboardSidebar auth={auth} />
                <div className="w-full flex-1 min-w-[300px]">
                    <DashboardHeader user={auth.user} />

                    <main className="p-6 overflow-y-auto">{children}</main>
                </div>
            </div>

            <Toaster closeButton richColors />
        </>
    );
};

export default DashboardLayout;
