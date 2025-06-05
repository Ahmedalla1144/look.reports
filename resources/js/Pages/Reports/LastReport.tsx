import Reports from "@/Components/Reports";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Report } from "@/types";
import { Head } from "@inertiajs/react";

type Props = {
    lastReport: Report;
};

export default function LastReport({ lastReport }: Props) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    My Last Reports
                </h2>
            }
            createRoute={route("reports.create")}
        >
            <Head title="My Last Report" />

            {!lastReport ? (
                <div className="text-center py-10 dark:bg-gray-800 my-10 w-max m-auto px-10 rounded max-w-[70%] shadow-xl">
                    <h4 className="text-black dark:text-gray-400 font-semibold text-lg md:text-xl capitalize">
                        No Reports Has recorded yet
                    </h4>
                </div>
            ) : (
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 py-12 w-max">
                    <Reports report={lastReport} editable />
                </div>
            )}
        </AuthenticatedLayout>
    );
}
