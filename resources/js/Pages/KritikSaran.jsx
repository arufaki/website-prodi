import { Head } from "@inertiajs/react";
import Parallax from "../Components/Elements/Parallax";
import radius from "/public/assets/images/banner/radius.webp";
import InputField from "../Components/Elements/InputField";
import useCrud from "../hooks/useCrud";
import { Info, Send } from "lucide-react";

const KritikSaran = () => {
    const { formData, errors, handleChange, handleSubmit } = useCrud({
        nama: "",
        email: "",
        pesan: "",
    });

    return (
        <>
            <Head title="Kritik & Saran" />
            <div className="min-h-screen bg-gray-50">
                <Parallax img={radius} title="Kritik & Saran" />
                <div className="container mx-auto px-4 py-10">
                    <h1 className="text-3xl font-bold mb-2 text-center">
                        Kritik & Saran
                    </h1>
                    <p className="mb-6 text-gray-500 text-center">
                        Silakan isi form berikut untuk mengirim kritik atau
                        saran Anda.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-lg flex-1">
                            <div className="flex items-center mb-4">
                                <Info className="text-primary text-2xl mr-2" />
                                <h2 className="text-xl font-semibold">
                                    Tentang Kritik & Saran
                                </h2>
                            </div>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Kritik & saran Anda sangat berharga bagi kami.
                                Dengan mengisi form ini, Anda membantu kami
                                untuk terus meningkatkan kualitas layanan dan
                                pengalaman pengguna. Kami berkomitmen untuk
                                memberikan layanan terbaik, dan feedback dari
                                Anda adalah langkah penting dalam proses
                                perbaikan kami.
                            </p>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Setiap kritik dan saran yang Anda berikan akan
                                ditinjau dengan seksama oleh tim kami. Kami
                                menghargai setiap masukan yang membangun dan
                                akan berusaha sebaik mungkin untuk merespons
                                dengan cepat dan tepat.
                            </p>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>
                                    Kritik & saran akan ditinjau oleh tim kami
                                </li>
                                <li>Kami akan merespons secepat mungkin</li>
                                <li>
                                    Informasi Anda akan dijaga kerahasiaannya
                                </li>
                                <li>Feedback Anda membantu kami berkembang</li>
                            </ul>
                        </div>
                        <form
                            onSubmit={(e) => handleSubmit(e, "/kritik-saran/")}
                            className="space-y-4 bg-white p-6 rounded-lg shadow-lg flex-1"
                        >
                            <InputField
                                label="Nama"
                                type="text"
                                id="nama"
                                name="nama"
                                value={formData.nama}
                                onChange={handleChange}
                                error={errors.nama}
                                placeholder="Masukkan nama Anda"
                            />
                            <InputField
                                label="Email"
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                error={errors.email}
                                placeholder="Masukkan email Anda"
                            />
                            <div>
                                <label
                                    htmlFor="pesan"
                                    className="block text-gray-700 font-medium mb-1"
                                >
                                    Pesan
                                </label>
                                <textarea
                                    id="pesan"
                                    name="pesan"
                                    value={formData.pesan}
                                    onChange={handleChange}
                                    className={`bg-white border ${
                                        errors.pesan
                                            ? "border-red-500"
                                            : "border-gray-300"
                                    } text-gray-900 text-sm rounded-lg block w-full p-2.5 focus:ring-0 focus:outline-none`}
                                    placeholder="Tulis kritik atau saran Anda di sini..."
                                    rows={5}
                                />
                                {errors.pesan && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.pesan}
                                    </p>
                                )}
                            </div>
                            <button
                                type="submit"
                                className="w-full cursor-pointer bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-lg text-lg shadow transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center"
                            >
                                <Send className="mr-2" />
                                Kirim
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default KritikSaran;
