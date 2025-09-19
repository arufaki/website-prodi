import { Link } from "@inertiajs/react";
import { ChevronRightIcon, HomeIcon } from "lucide-react";

export default function Breadcrumb({ breadcrumb }) {
    return (
        <div className="border-b border-gray-200">
            <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 flex py-4">
                <div className="flex items-center gap-2">
                    <Link href="/">
                        <HomeIcon className="w-4 h-4" />
                    </Link>
                    <ChevronRightIcon className="w-4 h-4" />
                    <Link href={breadcrumb.url}>
                        <p>{breadcrumb.label}</p>
                    </Link>
                    {breadcrumb.subLabel && (
                        <>
                            <ChevronRightIcon className="w-4 h-4" />
                            <Link href={breadcrumb.subLabel.url}>
                                <p>{breadcrumb.subLabel.label}</p>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
