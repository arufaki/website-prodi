import { Head, useForm } from "@inertiajs/react";
import { useEffect, useState } from "react";

const permissionGroups = [
    {
        category: "Banner",
        permissions: [
            "view banner",
            "add banner",
            "edit banner",
            "delete banner",
        ],
    },
    {
        category: "Berita",
        permissions: [
            "view berita",
            "add berita",
            "edit berita",
            "delete berita",
        ],
    },
    {
        category: "Blog",
        permissions: [
            "view blog",
            "add tag",
            "edit tag",
            "delete tag",
            "add category",
            "edit category",
            "delete category",
            "add blog",
            "edit blog",
            "delete blog",
        ],
    },
    {
        category: "Forum",
        permissions: ["view thread", "acc or reject thread"],
    },
    {
        category: "Kurikulum",
        permissions: [
            "view kurikulum",
            "add kurikulum",
            "edit kurikulum",
            "delete kurikulum",
            "add matkul",
            "edit matkul",
            "delete matkul",
            "set matkul",
            "set prasyarat",
        ],
    },
    {
        category: "Kritik & Saran",
        permissions: ["view kritik saran", "delete kritik saran"],
    },
    {
        category: "Loker SI",
        permissions: ["view loker", "add loker", "edit loker", "delete loker"],
    },
    {
        category: "Pengumuman",
        permissions: [
            "view pengumuman",
            "add pengumuman",
            "edit pengumuman",
            "delete pengumuman",
        ],
    },
    {
        category: "Ruang Mahasiswa",
        permissions: [
            "view ruang mahasiswa",
            "add ormawa",
            "edit ormawa",
            "delete ormawa",
            "acc or reject repository practice",
            "add file akademik",
            "edit file akademik",
            "delete file akademik",
        ],
    },
    {
        category: "Struktural",
        permissions: [
            "view structural",
            "add structural",
            "edit structural",
            "delete structural",
        ],
    },
    {
        category: "Tracer Study",
        permissions: [
            "view tracer",
            "view request approval",
            "acc or reject tracer",
            "add paket pertanyaan",
            "edit paket pertanyaan",
            "delete paket pertanyaan",
        ],
    },
    {
        category: "Mahasiswa",
        permissions: [
            "view mahasiswa",
            "add mahasiswa",
            "edit mahasiswa",
            "delete mahasiswa",
            "export mahasiswa",
            "import mahasiswa",
        ],
    },
    {
        category: "Visi & Misi",
        permissions: ["view visi misi", "edit visi misi"],
    },
    {
        category: "Profil Lulusan",
        permissions: ["view profil lulusan", "edit profil lulusan"],
    },
    {
        category: "User",
        permissions: ["view user list", "edit role to user", "delete user"],
    },
];

const Permission = ({ roles, auth }) => {
    const [selectedRole, setSelectedRole] = useState(roles[2]?.name || "");
    const [selectedRoleId, setSelectedRoleId] = useState(roles[2]?.id || "");

    // Inisialisasi useForm dengan struktur yang benar
    const { data, setData, post } = useForm({
        role: "",
        permissions: [],
    });

    // Set data awal saat komponen mount atau roles berubah
    useEffect(() => {
        if (roles.length > 0) {
            const role = roles[2];
            setSelectedRole(role.name);
            setSelectedRoleId(role.id);

            // Pastikan permissions selalu berupa array
            const rolePermissions = Array.isArray(role.permissions)
                ? role.permissions
                : [];

            setData({
                role: role.name,
                permissions: rolePermissions,
            });
        }
    }, [roles, setData]);

    // Handler ganti role
    const handleRoleChange = (e) => {
        const newRole = e.target.value;
        const role = roles.find((r) => r.name === newRole);
        if (role) {
            setSelectedRole(role.name);
            setSelectedRoleId(role.id);

            // Pastikan permissions selalu berupa array
            const rolePermissions = Array.isArray(role.permissions)
                ? role.permissions
                : [];

            setData({
                role: role.name,
                permissions: rolePermissions,
            });
        }
    };

    // Handler untuk check/uncheck semua permissions
    const handleCheckAll = (isChecked) => {
        if (isChecked) {
            // Ambil semua permissions dari semua kategori
            const allPermissions = permissionGroups.reduce((acc, group) => {
                return [...acc, ...group.permissions];
            }, []);
            setData("permissions", allPermissions);
        } else {
            // Kosongkan semua permissions
            setData("permissions", []);
        }
    };

    // Cek apakah semua permissions sudah dipilih
    const isAllChecked = () => {
        const allPermissions = permissionGroups.reduce((acc, group) => {
            return [...acc, ...group.permissions];
        }, []);
        const currentPermissions = Array.isArray(data.permissions)
            ? data.permissions
            : [];
        return (
            allPermissions.length > 0 &&
            allPermissions.every((permission) =>
                currentPermissions.includes(permission)
            )
        );
    };

    // Perbaikan handler permission toggle
    const handlePermissionToggle = (permission) => {
        const currentPermissions = Array.isArray(data.permissions)
            ? data.permissions
            : [];

        if (currentPermissions.includes(permission)) {
            // Hapus permission jika sudah ada
            setData(
                "permissions",
                currentPermissions.filter((p) => p !== permission)
            );
        } else {
            // Tambah permission jika belum ada
            setData("permissions", [...currentPermissions, permission]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        post(`/admin/permission/${selectedRoleId}/update`, {
            data: {
                permissions: data.permissions,
            },
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Role Permission" />
            <div className="container mx-auto flex flex-col items-start justify-start">
                <div className="w-full bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-gray-100">
                    {/* Pilihan Role */}
                    <div className="mb-8">
                        <label className="block text-base font-semibold mb-2 text-gray-700">
                            Pilih Role
                        </label>
                        <select
                            className="uppercase w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 text-gray-700 font-medium shadow-sm transition"
                            value={selectedRole}
                            onChange={handleRoleChange}
                        >
                            {roles
                                .filter(
                                    (role) =>
                                        ![
                                            "viewer",
                                            "alumni",
                                            "employer",
                                        ].includes(role.name.toLowerCase())
                                )
                                .map((role) => (
                                    <option
                                        key={role.id}
                                        value={role.name}
                                        className="uppercase"
                                    >
                                        {role.name}
                                    </option>
                                ))}
                        </select>
                    </div>
                    {/* Header */}
                    <h1 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-2 text-center tracking-tight">
                        Edit Permission untuk Role:{" "}
                        <span className="text-blue-600 uppercase">
                            {selectedRole}
                        </span>
                    </h1>
                    <p className="text-gray-500 mb-8 text-center">
                        Atur hak akses setiap role dengan mudah dan cepat
                    </p>
                    {/* Daftar Permission per Kategori dengan scroll */}
                    <form onSubmit={handleSubmit}>
                        {/* Checkbox Check All */}
                        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl shadow-sm">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="form-checkbox h-6 w-6 text-blue-600 border-gray-300 rounded focus:ring-blue-500 accent-blue-600"
                                    checked={isAllChecked()}
                                    onChange={(e) =>
                                        handleCheckAll(e.target.checked)
                                    }
                                />
                                <span className="text-lg font-semibold text-blue-700">
                                    Pilih Semua Permission
                                </span>
                            </label>
                            <p className="text-sm text-gray-600 mt-1 ml-9">
                                Centang untuk memilih semua permission sekaligus
                            </p>
                        </div>

                        <div className="space-y-8 max-h-[420px] overflow-y-auto pr-2 mb-8">
                            {permissionGroups.map((group, idx) => (
                                <section
                                    key={group.category}
                                    className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-6"
                                >
                                    <h2 className="text-lg font-semibold text-blue-700 mb-4">
                                        {group.category}
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {group.permissions.map((permission) => (
                                            <label
                                                key={permission}
                                                className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow border border-gray-100 hover:bg-blue-50 transition cursor-pointer"
                                            >
                                                <input
                                                    type="checkbox"
                                                    className="form-checkbox h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 accent-blue-600"
                                                    checked={
                                                        Array.isArray(
                                                            data.permissions
                                                        ) &&
                                                        data.permissions.includes(
                                                            permission
                                                        )
                                                    }
                                                    onChange={() =>
                                                        handlePermissionToggle(
                                                            permission
                                                        )
                                                    }
                                                    value={permission}
                                                    name={`permission-${permission}`}
                                                />
                                                <span className="text-gray-800 font-medium">
                                                    {permission}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                        {/* Tombol Simpan */}
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition text-lg"
                        >
                            Simpan
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Permission;
