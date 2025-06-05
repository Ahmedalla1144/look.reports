import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Series } from "@/types";
import { Head, useForm } from "@inertiajs/react";

type Props = {
    series: Series;
};

export default function Edit({ series }: Props) {
    const { data, setData, put, errors, processing } = useForm({
        id: series.id,
        series_name: series.series_name,
        season_number: series.season_number,
        episode_range: series.episode_range,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("series.update", series.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Edit Series
                </h2>
            }
        >
            <Head title="Edit Category" />
            <div className="max-w-lg mx-auto py-6">
                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 px-8 sm:border border-gray-500 py-8 rounded-3xl "
                >
                    <div>
                        <InputLabel value="Series Name" htmlFor="seriesName" />
                        <TextInput
                            className="w-full mt-1"
                            id="seriesName"
                            defaultValue={data.series_name}
                            onChange={(e) =>
                                setData("series_name", e.target.value)
                            }
                        />
                        <InputError
                            message={errors.series_name}
                            className="mt-2"
                        />
                    </div>

                    <div>
                        <InputLabel
                            value="Season Number"
                            htmlFor="seasonNumber"
                        />
                        <TextInput
                            className="w-full mt-1"
                            type="number"
                            id="seasonNumber"
                            value={data.season_number}
                            onChange={(e) =>
                                setData("season_number", Number(e.target.value))
                            }
                        />
                        <InputError
                            message={errors.season_number}
                            className="mt-2"
                        />
                    </div>

                    <div>
                        <InputLabel
                            value="Episode Range"
                            htmlFor="episodeRange"
                        />
                        <TextInput
                            className="w-full mt-1"
                            id="episodeRange"
                            type="text"
                            value={data.episode_range}
                            onChange={(e) =>
                                setData("episode_range", e.target.value)
                            }
                        />
                        <InputError
                            message={errors.episode_range}
                            className="mt-2"
                        />
                    </div>

                    <div className="flex items-center justify-end mt-4">
                        <PrimaryButton
                            type="submit"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-white hover:bg-blue-700"
                            disabled={processing}
                        >
                            Save
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
