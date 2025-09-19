import { Head } from "@inertiajs/react";
import ThreadCard from "@/Components/Admin/Forum/ThreadCard";

const ForumThread = ({ threads, auth }) => {
    return (
        <>
            <Head title="Forum - Admin Panel" />
            <div className="py-12">
                <div className="container mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h1 className="text-2xl font-semibold text-gray-900 mb-6">
                                Thread Pending ({threads.length})
                            </h1>

                            {threads.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">
                                    Tidak ada thread yang pending
                                </p>
                            ) : (
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {threads.map((thread) => (
                                        <ThreadCard
                                            key={thread.id}
                                            thread={thread}
                                            auth={auth}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ForumThread;
