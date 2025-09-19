import { Head, usePage } from "@inertiajs/react";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import LogoSI from "/public/assets/images/logo/logo-si.png";
import { Toaster } from "sonner";
import { useEffect } from "react";
import { toast } from "sonner";

const AdminLayout = ({ children }) => {
    const { flash, adminData } = usePage().props;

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
                <link rel="shortcut icon" href={LogoSI} type="image/x-icon" />
            </Head>

            <div className="flex overflow-hidden">
                <AdminSidebar />
                <div className="w-full flex-1 min-w-[300px]">
                    <AdminHeader user={adminData.user} />

                    <main className="p-6 overflow-y-auto">{children}</main>
                </div>
            </div>

            <Toaster closeButton richColors />
        </>
    );
};

export default AdminLayout;
