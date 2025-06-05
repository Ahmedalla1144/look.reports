import { Head, useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";
import { Category, Series } from "@/types";
import PrimaryButton from "@/Components/PrimaryButton";
import { useState } from "react";

interface MovieSeriesFormData {
    newReport: boolean;
    type: "movie" | "series";
    movieName: string;
    seriesName: string;
    seasons: { season_number: string; episode_range: string }[];
    categoryName: string;
    [key: string]: any;
}

interface Props {
    categories: Category[];
    series: Series[];
}

export default function MovieSeriesForm({ categories, series }: Props) {
    const [numbersOfSeasons, setNumbersOfSeasons] = useState<number>(1);
    const { data, setData, errors, post, processing, reset } =
        useForm<MovieSeriesFormData>({
            newReport: false,
            type: "movie",
            movieName: "",
            seriesName: "",
            categoryName: "",
            seasons: Array(numbersOfSeasons).fill({
                season_number: "",
                episode_range: "",
            }),
        });

    const handleSeasonChange = (
        index: number,
        field: string,
        value: string
    ) => {
        const updatedSeasons = [...data.seasons];
        updatedSeasons[index] = {
            ...updatedSeasons[index],
            [field]: field === "season_number" ? Number(value) : value,
        };
        setData("seasons", updatedSeasons);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(data);
        post(route("reports.store"));
        reset();
        console.log(errors);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Add New" />
            <div className="max-w-lg mx-auto py-6">
                <form
                    onSubmit={submit}
                    className="space-y-6 px-8 sm:border border-gray-500 py-8 rounded-3xl"
                >
                    {/* New Report Checkbox */}
                    <div>
                        <div className="flex flex-row gap-2">
                            <InputLabel
                                htmlFor="newReport"
                                value="Create New Report"
                            />
                            <Checkbox
                                id="newReport"
                                name="newReport"
                                checked={data.newReport}
                                onChange={(e) =>
                                    setData("newReport", e.target.checked)
                                }
                            />
                        </div>
                        <InputError
                            message={errors.newReport}
                            className="mt-2"
                        />
                    </div>

                    {/* Media Type Selection */}
                    <div>
                        <InputLabel htmlFor="type" value="Select Type" />
                        <select
                            id="type"
                            name="type"
                            value={data.type}
                            onChange={(e) => {
                                setData(
                                    "type",
                                    e.target.value as "movie" | "series"
                                );
                                setData("movieName", "");
                                setData("categoryName", "");
                                setData("seriesName", "");
                                setData("seasons", []);
                            }}
                            className="mt-1 block w-full border dark:border-gray-700 rounded-md dark:bg-gray-900 dark:text-gray-300"
                        >
                            <option value="movie">Movie</option>
                            <option value="series">Series</option>
                        </select>
                        <InputError message={errors.type} className="mt-2" />
                    </div>

                    {/* Category Input with datalist */}
                    <div>
                        <InputLabel htmlFor="categoryName" value="Category" />
                        <TextInput
                            id="categoryName"
                            list="category-list"
                            name="categoryName"
                            className="mt-1 block w-full"
                            value={data.categoryName}
                            onChange={(e) =>
                                setData("categoryName", e.target.value)
                            }
                            required
                        />
                        <datalist id="category-list">
                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.name}
                                />
                            ))}
                        </datalist>
                        <InputError
                            message={errors.categoryName}
                            className="mt-2"
                        />
                    </div>

                    {/* Series Fields (conditional) */}
                    {data.type === "series" && (
                        <>
                            <div>
                                <InputLabel
                                    htmlFor="seriesName"
                                    value="Series Name"
                                />
                                <TextInput
                                    id="seriesName"
                                    list="series-list"
                                    type="text"
                                    className="mt-1 block w-full"
                                    value={data.seriesName}
                                    onChange={(e) =>
                                        setData("seriesName", e.target.value)
                                    }
                                    required
                                />
                                <datalist id="series-list">
                                    {series.map((serie) => (
                                        <option
                                            key={serie.id}
                                            value={serie.series_name}
                                        />
                                    ))}
                                </datalist>
                                <InputError
                                    message={errors.seriesName}
                                    className="mt-2"
                                />
                            </div>

                            <div>
                                <InputLabel
                                    htmlFor="numberOfSeasons"
                                    value="Number Of Seasons"
                                />
                                <TextInput
                                    id="numbersOfSeasons"
                                    type="number"
                                    className="mt-1 block w-full"
                                    max={50}
                                    value={numbersOfSeasons}
                                    onChange={(e) => {
                                        const num = Math.max(
                                            1,
                                            Number(e.target.value)
                                        );
                                        setNumbersOfSeasons(num);
                                        if (num > data.seasons.length) {
                                            setData("seasons", [
                                                ...data.seasons,
                                                ...Array(
                                                    num - data.seasons.length
                                                ).fill({
                                                    season_number: "",
                                                    episode_range: "",
                                                }),
                                            ]);
                                        } else if (num < data.seasons.length) {
                                            setData(
                                                "seasons",
                                                data.seasons.slice(0, num)
                                            );
                                        }
                                    }}
                                    required
                                />
                            </div>

                            {Array.from({ length: numbersOfSeasons }).map(
                                (_, index) => (
                                    <div
                                        key={index}
                                        className="border p-4 rounded-lg"
                                    >
                                        <h3 className="font-medium mb-3 dark:text-gray-300 cursor-default">
                                            Season {index + 1}
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Season Number */}
                                            <div>
                                                <InputLabel
                                                    htmlFor={`seasonNumber-${index}`}
                                                    value="Season Number"
                                                />
                                                <TextInput
                                                    id={`seasonNumber-${index}`}
                                                    type="number"
                                                    className="mt-1 block w-full"
                                                    value={
                                                        data.seasons[index]
                                                            ?.season_number ||
                                                        ""
                                                    }
                                                    onChange={(e) =>
                                                        handleSeasonChange(
                                                            index,
                                                            "season_number",
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                />
                                                <InputError
                                                    message={
                                                        errors[
                                                            `seasons.${index}.season_number`
                                                        ]
                                                    }
                                                    className="mt-2"
                                                />
                                            </div>

                                            {/* Episode Range */}
                                            <div>
                                                <InputLabel
                                                    htmlFor={`episodeRange-${index}`}
                                                    value="Episode Range (e.g. E01-E10)"
                                                />
                                                <TextInput
                                                    id={`episodeRange-${index}`}
                                                    type="text"
                                                    className="mt-1 block w-full"
                                                    placeholder="E01-E10"
                                                    value={
                                                        data.seasons[index]
                                                            ?.episode_range ||
                                                        ""
                                                    }
                                                    onChange={(e) =>
                                                        handleSeasonChange(
                                                            index,
                                                            "episode_range",
                                                            e.target.value
                                                        )
                                                    }
                                                    required
                                                />
                                                <InputError
                                                    message={
                                                        errors[
                                                            `seasons.${index}.episode_range`
                                                        ]
                                                    }
                                                    className="mt-2"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )
                            )}
                        </>
                    )}

                    {/* Movie Field (conditional) */}
                    {data.type === "movie" && (
                        <div>
                            <InputLabel
                                htmlFor="movieName"
                                value="Movie Name"
                            />
                            <TextInput
                                id="movieName"
                                type="text"
                                className="mt-1 block w-full"
                                value={data.movieName}
                                onChange={(e) =>
                                    setData("movieName", e.target.value)
                                }
                                required
                            />
                            <InputError
                                message={errors.movieName}
                                className="mt-2"
                            />
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="flex items-center justify-end mt-4">
                        <PrimaryButton
                            type="submit"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-white hover:bg-blue-700"
                            disabled={processing}
                        >
                            Submit
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
