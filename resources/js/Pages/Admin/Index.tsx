import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { User } from "@/types";
import SelectInput from "@/Components/SelectInput";
import PrimaryButton from "@/Components/PrimaryButton";

interface Props {
    users: {
        data: User[];
    };
}

export default function Index({ users }: Props) {
    const { data, setData, post, processing } = useForm({
        userId: "",
        role: "user",
    });

    const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedUserId = e.target.value;
        setData("userId", selectedUserId);

        const selectedUser = users.data.find(
            (user) => user.id === Number(selectedUserId)
        );
        if (selectedUser) {
            setData("role", selectedUser.role);
        } else {
            setData("role", "user");
        }
    };

    const handleRoleChange = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("admin.updateRole"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Admin
                </h2>
            }
        >
            <Head title="Admin" />
            <div className="max-w-lg mx-auto py-6">
                <form
                    onSubmit={handleRoleChange}
                    className="space-y-6 border border-gray-600 px-10 py-10 rounded-xl shadow-xl"
                >
                    <div>
                        <label
                            htmlFor="userId"
                            className="block text-sm font-medium text-gray-800 dark:text-gray-300"
                        >
                            Select User
                        </label>
                        <SelectInput
                            id="userId"
                            name="userId"
                            value={data.userId}
                            onChange={handleUserChange}
                            required
                        >
                            <option value="">Select a user</option>
                            {users.data.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name.split(" ", 2).join(" ")} - (
                                    {user.email}) - {user.role}
                                </option>
                            ))}
                        </SelectInput>
                    </div>

                    <div>
                        <label
                            htmlFor="role"
                            className="block text-sm font-medium text-gray-800 dark:text-gray-300"
                        >
                            Change Role To
                        </label>
                        <select
                            id="role"
                            name="role"
                            value={data.role}
                            onChange={(e) => setData("role", e.target.value)}
                            className="mt-1 block w-full bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-300 border-gray-600 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-300"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <div className="flex items-center justify-end">
                        <PrimaryButton
                            type="submit"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            disabled={processing}
                        >
                            Change Role
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
