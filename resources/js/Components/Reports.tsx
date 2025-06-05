import { Movies, Report, Series } from "@/types";
import { Link } from "@inertiajs/react";
import { MdOutlineEdit } from "react-icons/md";

interface Props {
    report: Report;
    editable?: boolean;
}

export default function Reports({ report, editable = false }: Props) {
    console.log(report.content);
    return (
        <div className="border-2 border-gray-200 p-6 rounded-lg dark:border-gray-800 dark:bg-gray-800 animate-custom-show">
            <div className="text-sm font-medium leading-5 text-gray-700 dark:text-gray-400 flex flex-col gap-3">
                <p className="dark:text-gray-100 text-lg">
                    تقرير يوم {report.updated_at}
                </p>
                <p className="text-lg dark:text-gray-100">
                    **
                    {report.user_id.company.toUpperCase()}
                    **
                </p>
                {report.content.categories_series &&
                    report.content.categories_series.map(
                        (category: any, id) => (
                            <div key={id}>
                                <div className="flex gap-1 items-center justify-between">
                                    <p className="pb-3 dark:hover:text-gray-200 w-max transition-all duration-300">
                                        تم اضافة الى باقة مسلسلات{" "}
                                        {category.category.name} :
                                    </p>
                                    {editable && (
                                        <Link
                                            href={route(
                                                "category.edit",
                                                category.category.id
                                            )}
                                            className="dark:hover:text-gray-200 w-max transition-all duration-300"
                                        >
                                            <MdOutlineEdit />
                                        </Link>
                                    )}
                                </div>
                                {category.items.map(
                                    ({
                                        id,
                                        episode_range,
                                        season_number,
                                        series_name,
                                    }: Series) => {
                                        return (
                                            <div
                                                key={id}
                                                className="flex gap-5 items-center"
                                            >
                                                <p className="dark:hover:text-gray-200 w-max transition-all duration-300">
                                                    {series_name} S
                                                    {season_number < 10
                                                        ? `0${season_number}`
                                                        : season_number}{" "}
                                                    {episode_range}
                                                </p>
                                                {editable && (
                                                    <Link
                                                        href={route(
                                                            "series.edit",
                                                            id
                                                        )}
                                                        className="dark:hover:text-gray-200 w-max transition-all duration-300 px-1"
                                                    >
                                                        <MdOutlineEdit />
                                                    </Link>
                                                )}
                                            </div>
                                        );
                                    }
                                )}
                                <p>-------------------------------------</p>
                            </div>
                        )
                    )}
                {report.content.categories_movies &&
                    report.content.categories_movies.map(
                        (category: any, id) => (
                            <div key={id}>
                                <div className="flex gap-1 items-center justify-between">
                                    <p className="pb-3 dark:hover:text-gray-200 w-max transition-all duration-300">
                                        تم اضافة فيلم الى باقة{" "}
                                        {category.category.name} :
                                    </p>
                                    {editable && (
                                        <Link
                                            href={route(
                                                "category.edit",
                                                category.category.id
                                            )}
                                            className="dark:hover:text-gray-200 w-max transition-all duration-300"
                                        >
                                            <MdOutlineEdit />
                                        </Link>
                                    )}
                                </div>
                                {category.items.map((movie: Movies) => {
                                    return (
                                        <div
                                            key={movie.id}
                                            className="flex gap-5 items-center"
                                        >
                                            <p
                                                key={movie.id}
                                                className="dark:hover:text-gray-200 w-max transition-all duration-300"
                                            >
                                                {movie.name}
                                            </p>

                                            {editable && (
                                                <Link
                                                    href={route(
                                                        "movie.edit",
                                                        movie.id
                                                    )}
                                                    className="dark:hover:text-gray-200 w-max transition-all duration-300"
                                                >
                                                    <MdOutlineEdit />
                                                </Link>
                                            )}
                                        </div>
                                    );
                                })}
                                <p>-------------------------------------</p>
                            </div>
                        )
                    )}
            </div>
            <div className="text-sm leading-5 text-gray-500 dark:text-gray-400"></div>
        </div>
    );
}
