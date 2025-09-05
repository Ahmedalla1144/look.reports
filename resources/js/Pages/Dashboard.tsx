import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

interface Props {
    usersReportsCount: [
        {
            id: number;
            name: string;
            role: string;
            reports_count: number;
        }
    ];
}

export default function Dashboard({ usersReportsCount }: Props) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-xl sm:rounded-lg dark:bg-gray-800">
                        <h4 className="text-black text-xl md:text-lg dark:text-white pl-5 pt-5 underline underline-offset-4">
                            All Reports:
                        </h4>
                        <div className="p-6 text-gray-900 dark:text-gray-100 flex flex-wrap gap-5">
                            {usersReportsCount.map(
                                ({ id, name, reports_count, role }, i) => {
                                    return (
                                        <Link
                                            key={i}
                                            href={route("dashboard.show", id)}
                                            className=" h-min"
                                        >
                                            <div className="px-3 py-10 border rounded-lg border-gray-500 bg-transparent/25 shadow-lg w-full max-w-[250px] animate-custom-show">
                                                <h4>
                                                    <span className="text-gray-700 dark:text-gray-400">
                                                        Name:
                                                    </span>{" "}
                                                    {name}
                                                </h4>
                                                <p>
                                                    <span className="text-gray-700 dark:text-gray-400">
                                                        Reports Count:
                                                    </span>{" "}
                                                    {reports_count}
                                                </p>
                                                <p>
                                                    <span className="text-gray-700 dark:text-gray-400">
                                                        Role:
                                                    </span>{" "}
                                                    <span
                                                        className={`px-1 rounded text-lg text-white font-semibold capitalize ${
                                                            role === "super_admin"
                                                                ? "bg-red-600" : role === 'admin'
                                                                ? "bg-amber-700" : 'bg-blue-500'
                                                        }`}
                                                    >
                                                        {role}
                                                    </span>
                                                </p>
                                                <p className="text-sm pt-3 dark:hover:text-gray-100 dark:text-gray-400 animate-custom-bounce w-max h-min">Show Reports</p>
                                            </div>
                                        </Link>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
