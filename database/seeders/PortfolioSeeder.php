<?php

namespace Database\Seeders;

use App\Models\Portfolio;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    /**
     * Seed the portfolios table with realistic repair documentation items (without price/duration).
     */
    public function run(): void
    {
        Portfolio::query()->delete();

        $portfolios = [
            [
                'device_name' => 'iPhone 13 Pro — Ganti LCD Original',
                'issue_summary' => 'Layar green screen & retak akibat benturan, True Tone dipulihkan normal.',
                'duration' => '-',
                'category' => 'HP',
                'technician_note' => 'Unit masuk dalam kondisi layar berkedip hijau dan kaca retak di sudut kanan. Dilakukan pembongkaran rapi, pemindahan fleksibel sensor dan data True Tone ke panel baru, pemasangan seal tahan debu, serta pengujian sensitivitas sentuhan dan Face ID hingga berfungsi normal.',
                'image_path' => null,
            ],
            [
                'device_name' => 'Samsung Galaxy A54 — Ganti Baterai & Konektor Type-C',
                'issue_summary' => 'Baterai kembung mendorong backdoor & pengisian daya putus-nyambung.',
                'duration' => '-',
                'category' => 'HP',
                'technician_note' => 'Backdoor terangkat akibat sel baterai lama menggelembung serta pin konektor Type-C aus. Dilakukan penggantian baterai baru dan sub-board port charging original, lalu diuji pengisian cepat stabil tanpa panas berlebih.',
                'image_path' => null,
            ],
            [
                'device_name' => 'ASUS VivoBook 14 — Upgrade SSD NVMe & Deep Cleaning',
                'issue_summary' => 'Performa sangat lambat & kipas pendingin berbunyi kasar karena debu.',
                'duration' => '-',
                'category' => 'Laptop',
                'technician_note' => 'Harddisk lama mengalami bad sector ringan. Dilakukan pemasangan SSD NVMe baru, pemindahan data penting pelanggan secara utuh, pembersihan heatsink dan kipas, serta penggantian thermal paste agar suhu kerja tetap adem.',
                'image_path' => null,
            ],
            [
                'device_name' => 'Lenovo ThinkPad T480 — Perbaikan Jalur Power Motherboard',
                'issue_summary' => 'Laptop mati total, lampu indikator charger tidak menyala.',
                'duration' => '-',
                'category' => 'Laptop',
                'technician_note' => 'Hasil pengukuran multimeter menunjukkan kapasitor jalur utama short dan MOSFET regulator daya bocor. Dilakukan penggantian komponen SMD menggunakan micro-soldering, pembersihan PCB dengan flux cleaner, serta pengujian kestabilan daya.',
                'image_path' => null,
            ],
            [
                'device_name' => 'Kulkas LG 2 Pintu Inverter — Perbaikan Pendingin & Isi Freon',
                'issue_summary' => 'Bagian freezer kurang dingin dan ruang bawah tidak dingin sama sekali.',
                'duration' => '-',
                'category' => 'Elektronik Rumah Tangga',
                'technician_note' => 'Pengecekan tekanan manifold menunjukkan sirkulasi freon berkurang akibat sambungan pipa kapiler berkarat halus serta kipas evaporator terhambat bunga es. Dilakukan pengelasan ulang sambungan pipa, vakum sistem, pengisian ulang freon, dan pengujian suhu kembali dingin merata.',
                'image_path' => null,
            ],
            [
                'device_name' => 'Mesin Cuci Samsung Front Loading — Servis Modul & Pompa Air',
                'issue_summary' => 'Muncul kode error pada panel dan air menggenang tidak mau terkuras.',
                'duration' => '-',
                'category' => 'Elektronik Rumah Tangga',
                'technician_note' => 'Ditemukan lilitan motor drain pump bermasalah dan soket modul kontrol mengalami korosi lembap. Pompa pembuangan diganti unit baru, soket PCB dibersihkan serta dilapisi pelindung anti-lembap, lalu diuji siklus cuci hingga spin tuntas.',
                'image_path' => null,
            ],
        ];

        foreach ($portfolios as $portfolio) {
            Portfolio::create($portfolio);
        }
    }
}
