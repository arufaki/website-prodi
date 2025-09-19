import "./bootstrap";
import "../css/app.css";
import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import Layout from "./Components/Layouts/Layout";
import AdminLayout from "./Components/Layouts/Admin/AdminLayout";
import DashboardLayout from "./Components/Layouts/User/DashboardLayout";
import ForumLayout from "./Components/Layouts/Forum/ForumLayout";

createInertiaApp({
    title: (title) => `${title} | Sistem Informasi`,
    resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });
        let page = pages[`./Pages/${name}.jsx`];

        // Jika halaman adalah "Admin/Login", maka tidak pakai layout
        if (
            name === "Auth/Login" ||
            name === "Auth/Register" ||
            name === "Admin/Login"
        ) {
            page.default.layout = null;
        } else if (name.startsWith("Admin/")) {
            page.default.layout =
                page.default.layout ||
                ((page) => <AdminLayout>{page}</AdminLayout>);
        } else if (name.startsWith("User/")) {
            page.default.layout =
                page.default.layout ||
                ((page) => <DashboardLayout>{page}</DashboardLayout>);
        } else if (name.startsWith("Forum/")) {
            page.default.layout =
                page.default.layout ||
                ((page) => <ForumLayout>{page}</ForumLayout>);
        } else {
            page.default.layout =
                page.default.layout || ((page) => <Layout>{page}</Layout>);
        }

        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: "#547fdd",
    },
});
