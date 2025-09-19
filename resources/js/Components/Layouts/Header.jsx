import { Facebook, Instagram, Moon, Twitter, Youtube } from "react-feather";

export const Header = () => {
    return (
        <header className="bg-primary">
            <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <p className="text-white py-2">
                    {new Date().toLocaleDateString("id-ID", {
                        weekday: "long", // Menampilkan hari dalam bentuk panjang (misalnya: Selasa)
                        day: "numeric", // Menampilkan tanggal tanpa angka 0
                        month: "long", // Menampilkan bulan dalam bentuk panjang (misalnya: Januari)
                        year: "numeric", // Menampilkan tahun
                    })}
                </p>

                <div className="flex items-center justify-end gap-4">
                    <div className="flex items-center justify-end gap-4 py-2">
                        <a
                            target="__blank"
                            href="https://web.facebook.com/SistemInformasiUMRI"
                        >
                            <Facebook color="white" size={20} />
                        </a>
                        <a target="__blank" href="/">
                            <Twitter color="white" size={20} />
                        </a>
                        <a
                            target="__blank"
                            href="https://www.instagram.com/sisteminformasi_umri"
                        >
                            <Instagram color="white" size={20} />
                        </a>
                        <a
                            target="__blank"
                            href="https://www.youtube.com/channel/UCed4C5_Hf7YTB0fw8iD708w"
                        >
                            <Youtube color="white" size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};
