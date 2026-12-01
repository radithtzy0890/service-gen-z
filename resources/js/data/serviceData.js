export const HERO_WORKSHOP_IMAGE = '/images/hero-workshop.jpg';

export const SERVICES_DATA = [
    {
        id: 1,
        name: 'Ganti LCD, Touchscreen & Kaca Layar HP',
        category: 'HP',
        description:
            'Menangani layar pecah, retak, bergaris, blank hitam, ghost touch, dan touchscreen macet untuk iPhone maupun Android (Samsung, Xiaomi, OPPO, vivo, Realme). Pengerjaan presisi dengan pengujian fungsi sentuh serta sensor lengkap.',
        icon_name: 'Smartphone',
    },
    {
        id: 2,
        name: 'Ganti Baterai, Port Charger & Mati Total HP',
        category: 'HP',
        description:
            'Perbaikan baterai kembung/drop, HP tidak mau mengecas, konektor Type-C/Lightning longgar, kerusakan terkena air, hingga diagnosa jalur mesin/IC power & bootloop secara transparan.',
        icon_name: 'BatteryCharging',
    },
    {
        id: 3,
        name: 'Upgrade SSD, RAM & Optimasi Sistem Laptop/PC',
        category: 'Laptop',
        description:
            'Mengatasi laptop atau PC lemot, storage penuh, bluescreen, error sistem operasi, serta upgrade SSD NVMe/SATA dan penambahan RAM dengan migrasi data aman tanpa kehilangan file penting.',
        icon_name: 'HardDrive',
    },
    {
        id: 4,
        name: 'Perbaikan Motherboard, Keyboard, Layar & Overheat Laptop',
        category: 'Laptop',
        description:
            'Penanganan laptop mati total, tidak tampil gambar, keyboard error, engsel patah, kipas berisik, pembersihan debu menyeluruh, penggantian thermal paste, hingga perbaikan jalur mainboard.',
        icon_name: 'Laptop',
    },
    {
        id: 5,
        name: 'Service Kulkas, Freezer & Showcase',
        category: 'Elektronik Rumah Tangga',
        description:
            'Perbaikan kulkas 1 pintu, 2 pintu, inverter, dan showcase yang tidak dingin, bunga es menumpuk, kompresor tidak jalan, kebocoran pipa, penggantian thermostat/relay, serta isi ulang freon.',
        icon_name: 'Snowflake',
    },
    {
        id: 6,
        name: 'Service Mesin Cuci, TV & Elektronik Umum',
        category: 'Elektronik Rumah Tangga',
        description:
            'Menangani mesin cuci front/top loading (error modul, tidak buang air, pengering mati), TV LED/Smart TV (suara ada gambar gelap, mati total), kipas angin, dispenser, microwave, dan alat elektronik rumah tangga lainnya.',
        icon_name: 'Tv',
    },
];

export const PORTFOLIOS_DATA = [
    {
        id: 6,
        device_name: 'Mesin Cuci Samsung Front Loading — Servis Modul & Pompa Air',
        issue_summary:
            'Muncul kode error pada panel dan air menggenang tidak mau terkuras.',
        category: 'Elektronik Rumah Tangga',
        technician_note:
            'Ditemukan lilitan motor drain pump bermasalah dan soket modul kontrol mengalami korosi lembap. Pompa pembuangan diganti unit baru, soket PCB dibersihkan serta dilapisi pelindung anti-lembap, lalu diuji siklus cuci hingga spin tuntas.',
        image_url: '/images/placeholders/washer-repair.jpg',
    },
    {
        id: 5,
        device_name: 'Kulkas LG 2 Pintu Inverter — Perbaikan Pendingin & Isi Freon',
        issue_summary:
            'Bagian freezer kurang dingin dan ruang bawah tidak dingin sama sekali.',
        category: 'Elektronik Rumah Tangga',
        technician_note:
            'Pengecekan tekanan manifold menunjukkan sirkulasi freon berkurang akibat sambungan pipa kapiler berkarat halus serta kipas evaporator terhambat bunga es. Dilakukan pengelasan ulang sambungan pipa, vakum sistem, pengisian ulang freon, dan pengujian suhu kembali dingin merata.',
        image_url: '/images/placeholders/fridge-repair.jpg',
    },
    {
        id: 4,
        device_name: 'Lenovo ThinkPad T480 — Perbaikan Jalur Power Motherboard',
        issue_summary:
            'Laptop mati total, lampu indikator charger tidak menyala.',
        category: 'Laptop',
        technician_note:
            'Hasil pengukuran multimeter menunjukkan kapasitor jalur utama short dan MOSFET regulator daya bocor. Dilakukan penggantian komponen SMD menggunakan micro-soldering, pembersihan PCB dengan flux cleaner, serta pengujian kestabilan daya.',
        image_url: '/images/placeholders/laptop-board.jpg',
    },
    {
        id: 3,
        device_name: 'ASUS VivoBook 14 — Upgrade SSD NVMe & Deep Cleaning',
        issue_summary:
            'Performa sangat lambat & kipas pendingin berbunyi kasar karena debu.',
        category: 'Laptop',
        technician_note:
            'Harddisk lama mengalami bad sector ringan. Dilakukan pemasangan SSD NVMe baru, pemindahan data penting pelanggan secara utuh, pembersihan heatsink dan kipas, serta penggantian thermal paste agar suhu kerja tetap adem.',
        image_url: '/images/placeholders/laptop-ssd.jpg',
    },
    {
        id: 2,
        device_name: 'Samsung Galaxy A54 — Ganti Baterai & Konektor Type-C',
        issue_summary:
            'Baterai kembung mendorong backdoor & pengisian daya putus-nyambung.',
        category: 'HP',
        technician_note:
            'Backdoor terangkat akibat sel baterai lama menggelembung serta pin konektor Type-C aus. Dilakukan penggantian baterai baru dan sub-board port charging original, lalu diuji pengisian cepat stabil tanpa panas berlebih.',
        image_url: '/images/placeholders/phone-battery.jpg',
    },
    {
        id: 1,
        device_name: 'iPhone 13 Pro — Ganti LCD Original',
        issue_summary:
            'Layar green screen & retak akibat benturan, True Tone dipulihkan normal.',
        category: 'HP',
        technician_note:
            'Unit masuk dalam kondisi layar berkedip hijau dan kaca retak di sudut kanan. Dilakukan pembongkaran rapi, pemindahan fleksibel sensor dan data True Tone ke panel baru, pemasangan seal tahan debu, serta pengujian sensitivitas sentuhan dan Face ID hingga berfungsi normal.',
        image_url: '/images/placeholders/phone-lcd.jpg',
    },
];
