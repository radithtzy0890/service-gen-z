# Service Gen Z — Website Resmi & Portal Workshop

Aplikasi web full-stack Multi-Page untuk bisnis jasa perbaikan elektronik **Service Gen Z** (Bekasi Utara), dibangun dengan **Laravel**, **Inertia.js**, **React**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, dan **MySQL** (`service_gen_z`).

- **Lokasi**: Bekasi Utara, Kota Bekasi
- **WhatsApp**: [+62 838-5111-4661](https://wa.me/6283851114661)
- **Instagram**: [@service.gen.z](https://www.instagram.com/service.gen.z/)

---

## Fitur Utama

- **Arsitektur Multi-Page Inertia.js**:
  - **Beranda (`/`)**: Hero berbasis foto workshop realistis, tombol konsultasi WhatsApp dengan logo resmi WhatsApp, metode layanan (In-Store, Antar-Jemput, Home Service), running marquee keunggulan, highlight 3 kategori utama, preview galeri terbaru, dan banner CTA WhatsApp.
  - **Layanan (`/layanan`)**: Filter kategori interaktif (`Semua`, `HP`, `Laptop`, `Elektronik Rumah Tangga`), cakupan kerusakan yang ditangani (Smartphone, Laptop/PC, Kulkas, Mesin Cuci, TV, hingga elektronik umum), dan tombol **Konsultasi Kerusakan via WA** pre-filled sesuai layanan.
  - **Galeri Foto (`/galeri`)**: Grid foto dokumentasi hasil servis berasio seragam `aspect-[4/3]`, smooth zoom saat hover, dan modal Lightbox interaktif dengan catatan teknisi lengkap.
  - **Lokasi & Kontak (`/lokasi`)**: Informasi workshop Bekasi Utara, tautan langsung WhatsApp & Instagram (`@service.gen.z`), serta embed Google Maps interaktif.
- **Animasi Smooth & Responsif**: Transisi antar-halaman (`AnimatePresence`), reveal saat di-scroll (`whileInView`), navbar glassmorphism dengan indikator aktif (`layoutId`), drawer mobile responsif, dan Floating WhatsApp Button di semua halaman.
- **Dashboard Admin (`/dashboard` dengan Laravel Breeze)**:
  - **Kelola Galeri Foto**: Upload foto langsung dari galeri HP/laptop dengan live image preview, edit, dan hapus dokumentasi.
  - **Kelola Daftar Layanan**: Tambah, edit, dan hapus kategori serta daftar kerusakan layanan.

---

## Panduan Instalasi Lokal

### 1. Clone Repository & Masuk ke Direktori
```bash
git clone https://github.com/radithtzy0890/service-gen-z.git
cd service-gen-z
```

### 2. Install Dependensi Backend & Frontend
```bash
composer install
npm install --legacy-peer-deps
```

### 3. Konfigurasi Environment & Database MySQL
Salin `.env.example` menjadi `.env` (jika belum ada), buat database MySQL bernama `service_gen_z`, lalu sesuaikan kredensial `DB_*` di `.env`:
```bash
cp .env.example .env
php artisan key:generate
```

### 4. Migrasi, Seeder, Storage Link & Build Aset
```bash
php artisan migrate --seed
php artisan storage:link
npm run build
```

### 5. Jalankan Server Lokal
```bash
php artisan serve
```
Buka `http://127.0.0.1:8000` di browser.

> **Akun Admin Default (Seeder):**  
> Email: `admin@servicegenz.id` | Password: `password`
