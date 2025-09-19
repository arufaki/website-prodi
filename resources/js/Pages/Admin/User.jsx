import { Head, router } from "@inertiajs/react";
import React, { useState } from "react";
import { Edit, Trash } from "react-feather";
import Modal from "../../Components/Elements/Modal";
import { Toast } from "../../utils/toast";
import useCrud from "../../hooks/useCrud";

const User = ({ users, roles, auth }) => {
    const { handleDelete } = useCrud();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedRoles, setSelectedRoles] = useState([]);

    const handleEditClick = (user) => {
        setSelectedUser(user);
        const currentRoles = user.roles.map((role) => role.name);
        setSelectedRoles(currentRoles);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedUser(null);
        setSelectedRoles([]);
    };

    const handleSubmit = () => {
        const formData = new FormData();

        formData.append("_method", "PUT");

        // Tambahkan semua role yang dipilih ke dalam array roles[]
        selectedRoles.forEach((role) => {
            formData.append("roles[]", role);
        });

        router.post(`/admin/users/${selectedUser.id}`, formData, {
            onSuccess: () => {
                Toast.fire({
                    icon: "success",
                    title: "Data berhasil diperbarui!",
                });
                setIsModalOpen(false);
                setSelectedRoles([]);
            },
            onError: () => {
                Toast.fire({
                    icon: "error",
                    title: "Data gagal diperbarui!",
                });
            },
        });
    };

    return (
        <>
            <Head title="Users" />
            <div className="p-6 rounded-xl shadow-lg">
                <h1 className="text-3xl font-bold mb-4">Daftar Users</h1>

                <div className="overflow-x-auto sm:rounded-lg">
                    <table className="w-full text-sm text-left text-gray-700 border border-gray-100">
                        <thead className="text-xs uppercase bg-gray-200 text-gray-700 text-center">
                            <tr>
                                <th className="px-6 py-3">Nama User</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Roles</th>
                                <th className="px-6 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr
                                    key={user.id}
                                    className="bg-white text-center border-b border-gray-100"
                                >
                                    <td className="px-6 py-4">{user.name}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">
                                        {user.roles
                                            .map((r) => r.name)
                                            .join(", ")}
                                    </td>
                                    <td className="px-6 py-4 flex justify-center space-x-3">
                                        <button
                                            className={`text-blue-600 hover:underline cursor-pointer ${
                                                !auth.permissions.includes(
                                                    "edit role to user"
                                                )
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleEditClick(user)
                                            }
                                            disabled={
                                                !auth.permissions.includes(
                                                    "edit role to user"
                                                )
                                            }
                                        >
                                            <Edit />
                                        </button>
                                        <button
                                            className={`text-red-600 hover:underline cursor-pointer ${
                                                !auth.permissions.includes(
                                                    "delete user"
                                                )
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleDelete(
                                                    user.id,
                                                    "/admin/users/"
                                                )
                                            }
                                            disabled={
                                                !auth.permissions.includes(
                                                    "delete user"
                                                )
                                            }
                                        >
                                            <Trash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal
                isModalOpen={isModalOpen}
                onClose={handleCloseModal}
                title="Edit Role User"
                modalStyle="max-w-md"
            >
                {selectedUser && (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">
                                Nama
                            </label>
                            <input
                                type="text"
                                value={selectedUser.name}
                                readOnly
                                className="w-full border p-2 rounded"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                Email
                            </label>
                            <input
                                type="text"
                                value={selectedUser.email}
                                readOnly
                                className="w-full border p-2 rounded"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Roles
                            </label>
                            <div className="flex flex-col gap-2">
                                {roles.map((role) => (
                                    <label
                                        key={role.id}
                                        className="inline-flex items-center space-x-2"
                                    >
                                        <input
                                            type="checkbox"
                                            value={role.name}
                                            checked={selectedRoles.includes(
                                                role.name
                                            )}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedRoles([
                                                        ...selectedRoles,
                                                        role.name,
                                                    ]);
                                                } else {
                                                    setSelectedRoles(
                                                        selectedRoles.filter(
                                                            (r) =>
                                                                r !== role.name
                                                        )
                                                    );
                                                }
                                            }}
                                            className="form-checkbox h-4 w-4 text-blue-600"
                                        />
                                        <span>{role.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={handleSubmit}
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Simpan Role
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default User;
