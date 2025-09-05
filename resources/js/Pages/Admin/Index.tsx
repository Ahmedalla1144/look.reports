import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { User } from "@/types";
import SelectInput from "@/Components/SelectInput";
import PrimaryButton from "@/Components/PrimaryButton";
import DangerButton from "@/Components/DangerButton";
import { useMemo, useState } from "react";

interface Props {
    users: { data: User[] };
}

export default function Index({ users }: Props) {
    const { auth } = usePage<{ auth: { user: User } }>().props;
    const me = auth.user;

    const [userRole, setUserRole] = useState<"user" | "admin" | "super_admin">(
        "user"
    );

    const {
        data,
        setData,
        post,
        processing,
        delete: destroy,
        patch,
        reset,
    } = useForm({
        userId: "",
        role: "user",
    });

    const selectedIdNum = useMemo(
        () => Number(data.userId || 0),
        [data.userId]
    );

    const selectedUser = useMemo(
        () => users.data.find((u) => u.id === selectedIdNum),
        [users.data, selectedIdNum]
    );

    const isSelf = selectedIdNum === me.id;
    const isTrashed = !!(selectedUser as any)?.deleted_at;

    const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedUserId = e.target.value;
        setData("userId", selectedUserId);

        const u = users.data.find((uu) => uu.id === Number(selectedUserId));
        if (u) {
            setUserRole(u.role as any);
            setData("role", u.role);
        } else {
            setUserRole("user");
            setData("role", "user");
        }
    };

    const handleRoleChange = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("admin.updateRole"), {
            preserveScroll: true,
            onSuccess: () => {
                setUserRole(data.role as any);
            },
        });
    };

    const canEditRoles =
        !!selectedIdNum &&
        !isSelf &&
        (me.role === "super_admin" ||
            (me.role === "admin" && userRole !== "super_admin"));

    const canDeactivate =
        !!selectedIdNum &&
        !isSelf &&
        userRole !== "super_admin" &&
        ((me.role === "admin" && userRole === "user") ||
            (me.role === "super_admin" &&
                (userRole === "user" || userRole === "admin")));

    const handleDeactivate = () => {
        if (!canDeactivate) return;
        if (!confirm("Are you sure you want to deactivate this user?")) return;

        destroy(route("admin.destroy", selectedIdNum), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setUserRole("user");
            },
        });
    };

    const handleRestore = () => {
        if (!selectedIdNum) return;
        if (!confirm("Restore this user?")) return;

        patch(route("admin.restore", selectedIdNum), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setUserRole("user");
            },
        });
    };

    const changeRoleDisabled =
        processing ||
        !selectedIdNum ||
        userRole === data.role ||
        !canEditRoles ||
        isTrashed;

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
                                    {user.name.split(" ", 2).join(" ")} (
                                    {user.email}) — {user.role}
                                    {(user as any)?.deleted_at
                                        ? " — deactivated"
                                        : ""}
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
                            disabled={
                                !canEditRoles || !selectedIdNum || isTrashed
                            }
                            value={data.role}
                            onChange={(e) => setData("role", e.target.value)}
                            className="mt-1 block w-full bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-300 border-gray-600 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-300"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                            <option
                                value="super_admin"
                                disabled={me.role !== "super_admin" || isSelf}
                            >
                                Super Admin
                            </option>
                        </select>
                        {!canEditRoles && selectedIdNum ? (
                            <p className="mt-1 text-xs text-gray-500">
                                You don’t have permission to change this user’s
                                role.
                            </p>
                        ) : null}
                        {isTrashed ? (
                            <p className="mt-1 text-xs text-amber-600">
                                This user is deactivated. Restore to change
                                role.
                            </p>
                        ) : null}
                    </div>

                    <div className="flex items-center justify-end gap-2">
                        <PrimaryButton
                            type="submit"
                            disabled={changeRoleDisabled}
                        >
                            Change Role
                        </PrimaryButton>

                        {isTrashed ? (
                            <PrimaryButton
                                type="button"
                                onClick={handleRestore}
                                disabled={processing || !selectedIdNum}
                            >
                                Restore User
                            </PrimaryButton>
                        ) : (
                            <DangerButton
                                type="button"
                                onClick={handleDeactivate}
                                disabled={processing || !canDeactivate}
                            >
                                Deactivate User
                            </DangerButton>
                        )}
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
