import Reports from "@/Components/Reports";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Report } from "@/types";
import { Head, router } from "@inertiajs/react";
import { useState } from "react";

type Props = {
    reports: {
        data: Report[];
    };
    searchParam: any;
};

export default function Index({ reports, searchParam }: Props) {
    const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(
        null
    );

    if (!searchParam) {
        searchParam = {};
    }
    const handleFiltering = (name: string, value: string) => {
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        if (value) {
            searchParam[name] = value;
        } else {
            delete searchParam[name];
        }
        console.log(searchParam);
        router.get(route("reports.index"), searchParam);
    };
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    My Reports
                </h2>
            }
            createRoute={route("reports.create")}
        >
            <Head title="My Reports" />

            <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="py-5 flex justify-end">
                    <TextInput
                        onChange={(e) =>
                            handleFiltering("search", e.target.value)
                        }
                        defaultValue={searchParam.search}
                        isFocused={searchParam?.search}
                        placeholder="Search"
                        className="self-end"
                    />
                </div>
            </div>

            {!reports.data.length ? (
                <div className="text-center py-10 dark:bg-gray-800 my-10 w-max m-auto px-10 rounded max-w-[70%] shadow-xl">
                    <h4 className="text-black dark:text-gray-400 font-semibold text-lg md:text-xl capitalize">
                        No Reports Has recorded yet
                    </h4>
                </div>
            ) : (
                <div className="pb-12">
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {reports.data.map((report) => (
                                <div key={report.id}>
                                    <Reports report={report} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
