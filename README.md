# Service Gen Z — Website Resmi Workshop Elektronik Bekasi Utara

Aplikasi web Multi-Page berbasis **React + Vite + React Router DOM + Tailwind CSS + Framer Motion** (disertai struktur backend Laravel/MySQL opsional) untuk bisnis jasa perbaikan elektronik **Service Gen Z** di Bekasi Utara.

- **Lokasi**: Bekasi Utara, Kota Bekasi
- **WhatsApp**: [+62 838-5111-4661](https://wa.me/6283851114661)
- **Instagram**: [@service.gen.z](https://www.instagram.com/service.gen.z/)

---

## Fitur Utama

- **Optimasi Lintas Perangkat (Android, iOS Safari, iPad, MacBook & Laptop)**:
  - Menggunakan `viewport-fit=cover`, `min-h-[100dvh]`, safe-area padding (`pb-safe`), dan `overflow-x-hidden` agar bebas geser horizontal serta tidak tertutup bilah navigasi bawah iOS Safari.
  - Touch target minimal `44px`, font interaktif minimal `16px` untuk mencegah auto-zoom iOS, serta grid responsif 1–4 kolom.
- **Arsitektur Multi-Page SPA (`react-router-dom`)**:
  - **Beranda (`/`)**: Hero berbasis foto workshop realistis, tombol konsultasi WhatsApp dengan logo resmi WhatsApp, metode layanan (Workshop, Antar-Jemput, Home Service), running marquee keunggulan, highlight 3 kategori utama, preview galeri terbaru, dan banner CTA WhatsApp.
  - **Layanan (`/layanan`)**: Filter kategori interaktif (`Semua`, `HP`, `Laptop`, `Elektronik Rumah Tangga`), cakupan kerusakan yang ditangani (Smartphone, Laptop/PC, Kulkas, Mesin Cuci, TV, hingga elektronik umum), dan tombol **Konsultasi Kerusakan via WA**.
  - **Galeri Foto (`/galeri`)**: Grid foto dokumentasi hasil servis berasio seragam `aspect-[4/3]`, smooth zoom saat hover, dan modal Lightbox interaktif dengan catatan teknisi lengkap.
  - **Lokasi & Kontak (`/lokasi`)**: Informasi workshop Bekasi Utara, tautan langsung WhatsApp & Instagram (`@service.gen.z`), serta embed Google Maps interaktif.
- **Siap Deploy ke Vercel**: Konfigurasi `vercel.json` SPA rewrites dan output build statis Vite ke folder `dist/`.

---

## Panduan Instalasi & Build Lokal (React + Vite)

### 1. Clone Repository
```bash
git clone https://github.com/radithtzy0890/service-gen-z.git
cd service-gen-z
```

### 2. Install Dependensi & Jalankan Mode Development
```bash
npm install --legacy-peer-deps
npm run dev
```

### 3. Build Produksi (`dist/`) & Deploy ke Vercel
```bash
npm run build
npx vercel --prod
```

---

## Catatan Backend Laravel (Opsional)
Repository ini juga menyimpan struktur Laravel, migrasi, dan seeder MySQL (`service_gen_z`) jika dijalankan dengan PHP/Composer:
```bash
composer install
php artisan migrate --seed
php artisan storage:link
```
