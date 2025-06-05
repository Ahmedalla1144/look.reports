import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Category } from "@/types";
import { Head, useForm } from "@inertiajs/react";

type Props = {
    category: Category;
};

export default function Edit({ category }: Props) {
    const { data, setData, put, errors, processing } = useForm({
        id: category.id,
        name: category.name,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('category.update', category.id))
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Edit Category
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
                        <InputLabel
                            value="Category Name"
                            htmlFor="categoryName"
                        />
                        <TextInput
                            className="w-full mt-1"
                            id="categoryName"
                            defaultValue={data.name}
                            onChange={(e) =>
                                setData("name", e.target.value)
                            }
                        />
                        <InputError message={errors.name} className="mt-2" />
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
