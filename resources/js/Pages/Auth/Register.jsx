import { Head, Link, useForm, usePage } from "@inertiajs/react";
import InputField from "../../Components/Elements/InputField";
import { useEffect } from "react";
import { Toast } from "../../utils/toast";
import { toast, Toaster } from "sonner";

export default function Register() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post("/register");
    };

    useEffect(() => {
        if (errors.email) {
            Toast.fire({
                icon: "error",
                title: errors.email,
            });
        }
    }, [errors.email]);

    useEffect(() => {
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    return (
        <>
            <Head title="Register" />
            <div className="min-h-screen flex flex-col md:flex-row bg-white">
                {/* Kiri: Gambar & Quote */}
                <div className="w-full md:w-2/3 flex flex-col justify-between bg-white overflow-hidden shadow-lg order-1 md:order-none">
                    <div className="relative w-full h-64 md:h-full flex flex-col justify-end">
                        <img
                            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
                            alt="Register Side"
                            className="object-cover w-full h-full min-h-[200px] md:min-h-[400px]"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="absolute bottom-0 left-0 p-4 md:p-8 text-white z-10">
                            <div className="text-lg md:text-2xl font-semibold mb-2">
                                "Simply all the tools that my team and I need."
                            </div>
                            <div className="text-xs md:text-sm opacity-80">
                                Karen Yue
                                <br />
                                Director of Digital Marketing Technology
                            </div>
                        </div>
                        <div className="absolute top-4 left-4 md:top-8 md:left-8 flex items-center gap-2 z-10">
                            <img
                                src="/assets/images/logo/si-logo-no-text.png"
                                alt="Logo"
                                className="w-10 h-10 md:w-11 md:h-11"
                            />
                            <span className="text-white text-lg md:text-xl font-bold tracking-wide">
                                Sistem Informasi UMRI
                            </span>
                        </div>
                    </div>
                </div>

                {/* Kanan: Form Register */}
                <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6 md:p-16 min-h-[60vh] order-2 md:order-none">
                    {/* ALERT ERROR EMAIL */}
                    {errors.email && (
                        <div className="w-full max-w-md mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
                            {errors.email}
                        </div>
                    )}
                    <form
                        onSubmit={submit}
                        className="w-full max-w-md space-y-6"
                    >
                        <div className="mb-6">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center md:text-left">
                                Daftar Akun Baru
                            </h2>
                            <p className="text-gray-500 text-center md:text-left">
                                Buat akun untuk mengakses sistem informasi SI
                                UMRI.
                            </p>
                        </div>
                        <InputField
                            label="Nama Lengkap"
                            type="text"
                            id="name"
                            name="name"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            error={errors.name}
                            placeholder="Nama Lengkap"
                        />
                        <InputField
                            label="Email"
                            type="email"
                            id="email"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            error={errors.email}
                            placeholder="contoh@email.com"
                        />
                        <InputField
                            label="Password"
                            type="password"
                            id="password"
                            name="password"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            error={errors.password}
                            placeholder="Masukkan password"
                        />
                        <InputField
                            label="Konfirmasi Password"
                            type="password"
                            id="password_confirmation"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            error={errors.password_confirmation}
                            placeholder="Ulangi password"
                        />
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-lg text-lg shadow transition"
                            disabled={processing}
                        >
                            Daftar
                        </button>
                        <div className="flex items-center gap-2 my-2">
                            <div className="flex-1 h-px bg-gray-200" />
                            <span className="text-gray-400 text-sm">OR</span>
                            <div className="flex-1 h-px bg-gray-200" />
                        </div>
                        <a
                            href="/auth/google"
                            className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 rounded-lg border border-gray-200 shadow-sm transition mb-2"
                        >
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="Google"
                                className="w-5 h-5"
                            />
                            Daftar dengan Google
                        </a>
                        <a
                            href="/auth/github"
                            className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 rounded-lg border border-gray-200 shadow-sm transition"
                        >
                            <img
                                src="https://www.svgrepo.com/show/512317/github-142.svg"
                                alt="GitHub"
                                className="w-5 h-5"
                            />
                            Daftar dengan GitHub
                        </a>
                    </form>
                    <div className="mt-8 text-center text-gray-500 text-sm">
                        Sudah punya akun?{" "}
                        <Link
                            href="/login"
                            className="text-primary font-semibold hover:underline"
                        >
                            Masuk
                        </Link>
                    </div>
                </div>
            </div>

            <Toaster closeButton richColors />
        </>
    );
}
