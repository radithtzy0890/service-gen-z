<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Seed the services table with realistic services matching Service Gen Z Bekasi Utara.
     */
    public function run(): void
    {
        Service::query()->delete();

        $services = [
            [
                'name' => 'Ganti LCD, Touchscreen & Kaca Layar HP',
                'category' => 'HP',
                'description' => 'Menangani layar pecah, retak, bergaris, blank hitam, ghost touch, dan touchscreen macet untuk iPhone maupun Android (Samsung, Xiaomi, OPPO, vivo, Realme). Pengerjaan presisi dengan pengujian fungsi sentuh serta sensor lengkap.',
                'estimated_time' => '-',
                'starting_price' => 0,
                'icon_name' => 'Smartphone',
            ],
            [
                'name' => 'Ganti Baterai, Port Charger & Mati Total HP',
                'category' => 'HP',
                'description' => 'Perbaikan baterai kembung/drop, HP tidak mau mengecas, konektor Type-C/Lightning longgar, kerusakan terkena air, hingga diagnosa jalur mesin/IC power & bootloop secara transparan.',
                'estimated_time' => '-',
                'starting_price' => 0,
                'icon_name' => 'BatteryCharging',
            ],
            [
                'name' => 'Upgrade SSD, RAM & Optimasi Sistem Laptop/PC',
                'category' => 'Laptop',
                'description' => 'Mengatasi laptop atau PC lemot, storage penuh, bluescreen, error sistem operasi, serta upgrade SSD NVMe/SATA dan penambahan RAM dengan migrasi data aman tanpa kehilangan file penting.',
                'estimated_time' => '-',
                'starting_price' => 0,
                'icon_name' => 'HardDrive',
            ],
            [
                'name' => 'Perbaikan Motherboard, Keyboard, Layar & Overheat Laptop',
                'category' => 'Laptop',
                'description' => 'Penanganan laptop mati total, tidak tampil gambar, keyboard error, engsel patah, kipas berisik, pembersihan debu menyeluruh, penggantian thermal paste, hingga perbaikan jalur mainboard.',
                'estimated_time' => '-',
                'starting_price' => 0,
                'icon_name' => 'Laptop',
            ],
            [
                'name' => 'Service Kulkas, Freezer & Showcase',
                'category' => 'Elektronik Rumah Tangga',
                'description' => 'Perbaikan kulkas 1 pintu, 2 pintu, inverter, dan showcase yang tidak dingin, bunga es menumpuk, kompresor tidak jalan, kebocoran pipa, penggantian thermostat/relay, serta isi ulang freon.',
                'estimated_time' => '-',
                'starting_price' => 0,
                'icon_name' => 'Snowflake',
            ],
            [
                'name' => 'Service Mesin Cuci, TV & Elektronik Umum',
                'category' => 'Elektronik Rumah Tangga',
                'description' => 'Menangani mesin cuci front/top loading (error modul, tidak buang air, pengering mati), TV LED/Smart TV (suara ada gambar gelap, mati total), kipas angin, dispenser, microwave, dan alat elektronik rumah tangga lainnya.',
                'estimated_time' => '-',
                'starting_price' => 0,
                'icon_name' => 'Tv',
            ],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}
