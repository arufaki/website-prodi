# Panduan Instalasi dan Menjalankan Proyek

## Persyaratan

Pastikan kamu sudah menginstall:

-   PHP
-   Composer
-   Node.js & npm
-   Laravel
-   Database (MySQL/PostgreSQL sesuai kebutuhan proyek)

## Langkah Instalasi

1. **Clone repository** (jika belum):
    ```sh
    git clone https://github.com/dennykunn/sisteminformasi.git
    cd sisteminformasi
    ```
2. **Jalankan perintah berikut untuk menginstall dependensi PHP:**
    ```sh
    composer install
    ```
3. **Jalankan perintah berikut untuk menginstall dependensi front-end:**
    ```sh
    npm install
    ```
4. **Buat file konfigurasi environment dengan mengganti nama `.env.example` menjadi `.env`:**
    ```sh
    cp .env.example .env
    ```
5. **Generate App Key dengan perintah:**
    ```sh
    php artisan key:generate
    ```
6. **Jalankan server Laravel:**
    ```sh
    php artisan serve
    ```
7. **Di terminal yang berbeda, jalankan Vite untuk memproses aset front-end:**
    ```sh
    npm run dev
    ```
8. **Jalankan migrasi database:**
    ```sh
    php artisan migrate
    ```

## Catatan

-   Pastikan `.env` sudah dikonfigurasi dengan benar, termasuk pengaturan database.
-   Jika ada error saat menjalankan perintah `php artisan migrate`, cek koneksi database di `.env`.

Proyek siap dijalankan! 🚀
