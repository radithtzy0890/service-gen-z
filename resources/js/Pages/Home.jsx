import { motion } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    Home as HomeIcon,
    Laptop,
    MapPin,
    Smartphone,
    Snowflake,
    Store,
    Truck,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import MarqueeTicker from '@/Components/MarqueeTicker';
import PageTitle from '@/Components/PageTitle';
import PortfolioCard from '@/Components/PortfolioCard';
import PortfolioLightbox from '@/Components/PortfolioLightbox';
import { HERO_WORKSHOP_IMAGE, PORTFOLIOS_DATA } from '@/data/serviceData';
import { getWhatsAppUrl } from '@/utils/constants';
import { WhatsAppIcon } from '@/utils/icons';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
};

const SERVICE_METHODS = [
    {
        icon: Store,
        title: 'Datang ke Workshop',
        desc: 'Pengecekan langsung & transparan di workshop Bekasi Utara.',
    },
    {
        icon: Truck,
        title: 'Antar-Jemput Unit',
        desc: 'Layanan pickup & antar perangkat area Bekasi Utara.',
    },
    {
        icon: HomeIcon,
        title: 'Home Service',
        desc: 'Teknisi datang ke rumah untuk kulkas, mesin cuci & TV.',
    },
];

const HIGHLIGHT_CATEGORIES = [
    {
        title: 'Smartphone & Tablet',
        category: 'HP',
        icon: Smartphone,
        description:
            'Perbaikan menyeluruh untuk iPhone dan HP Android: layar retak/bergaris, touchscreen macet, baterai kembung/drop, port charger, hingga mati total.',
        points: [
            'Ganti LCD, touchscreen, baterai, & port cas',
            'Penanganan HP kena air, bootloop, & IC power',
            'Pengecekan jujur dan bergaransi resmi toko',
        ],
    },
    {
        title: 'Laptop & Komputer (PC)',
        category: 'Laptop',
        icon: Laptop,
        description:
            'Upgrade SSD & RAM tanpa hilang data, deep cleaning + ganti thermal paste, perbaikan keyboard, layar, engsel, hingga perbaikan jalur motherboard.',
        points: [
            'Solusi laptop lemot, overheat, & bluescreen',
            'Perbaikan motherboard mati total & no display',
            'Untuk laptop kerja, kuliah, hingga gaming',
        ],
    },
    {
        title: 'Kulkas, Mesin Cuci & Elektronik',
        category: 'Elektronik Rumah Tangga',
        icon: Snowflake,
        description:
            'Penanganan kulkas tidak dingin, isi freon, mesin cuci error modul/tidak buang air, TV LED, kipas angin, hingga alat elektronik umum lainnya.',
        points: [
            'Service kulkas, freezer, & showcase',
            'Mesin cuci front/top loading & TV LED',
            'Bisa kunjungan cek langsung ke rumah',
        ],
    },
];

export default function Home() {
    const [selectedPortfolio, setSelectedPortfolio] = useState(null);
    const latestPortfolios = PORTFOLIOS_DATA.slice(0, 4);

    const heroWaUrl = getWhatsAppUrl(
        'Halo Service Gen Z, saya mau konsultasi perbaikan perangkat',
    );

    return (
        <>
            <PageTitle title="Beranda — Service HP, Laptop & Elektronik Bekasi Utara" />

            {/* 1. Two-Column Photo-Driven Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] bg-dot-matrix">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-200/35 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-sky-100/50 blur-3xl"
                />

                <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:py-20">
                    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        {/* Left Column: Copy & Primary CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.45,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="lg:col-span-6"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-sky-700 shadow-xs">
                                <MapPin
                                    className="h-3.5 w-3.5 text-sky-600"
                                    aria-hidden="true"
                                />
                                <span>Workshop Elektronik • Bekasi Utara</span>
                            </div>

                            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                                Service Cepat,{' '}
                                <span className="bg-gradient-to-r from-sky-600 to-sky-500 bg-clip-text text-transparent">
                                    Cek Jujur
                                </span>
                                , Bergaransi
                            </h1>

                            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                                Solusi perbaikan segala jenis perangkat
                                elektronik Anda: mulai dari{' '}
                                <strong className="font-semibold text-slate-800">
                                    Smartphone
                                </strong>
                                ,{' '}
                                <strong className="font-semibold text-slate-800">
                                    Laptop &amp; PC
                                </strong>
                                , hingga{' '}
                                <strong className="font-semibold text-slate-800">
                                    Peralatan Rumah Tangga
                                </strong>{' '}
                                seperti Kulkas, Mesin Cuci, TV, sampai alat
                                elektronik umum lainnya. Diagnosa jujur dan
                                transparan sebelum pengerjaan.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                                <motion.a
                                    href={heroWaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-green-600/25 transition hover:bg-[#15803D]"
                                >
                                    <WhatsAppIcon className="h-5 w-5" />
                                    <span>Konsultasi via WhatsApp</span>
                                </motion.a>

                                <motion.div whileTap={{ scale: 0.96 }}>
                                    <Link
                                        to="/layanan"
                                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-bold text-slate-800 shadow-xs transition hover:border-sky-300 hover:bg-sky-50/50 hover:text-sky-700 sm:w-auto"
                                    >
                                        <span>Lihat Layanan</span>
                                        <ArrowRight
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                    </Link>
                                </motion.div>
                            </div>

                            {/* Service Method Strip */}
                            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-3">
                                {SERVICE_METHODS.map((method) => {
                                    const Icon = method.icon;
                                    return (
                                        <div
                                            key={method.title}
                                            className="flex items-start gap-2.5"
                                        >
                                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                                                <Icon
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                            <div>
                                                <p className="text-xs font-bold text-slate-900">
                                                    {method.title}
                                                </p>
                                                <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                                                    {method.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Right Column: Clean Realistic Workshop Photo without Overlays */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: 14 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="lg:col-span-6"
                        >
                            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-xl">
                                <img
                                    src={HERO_WORKSHOP_IMAGE}
                                    alt="Teknisi Service Gen Z Bekasi Utara sedang memperbaiki perangkat elektronik di meja kerja"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. Infinite Running Marquee Ticker */}
            <MarqueeTicker />

            {/* 3. Highlight Layanan Utama (3 Kategori) */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
                            Spesialisasi Workshop
                        </span>
                        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Layanan Perbaikan Utama
                        </h2>
                        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
                            Pilih kategori perangkat Anda untuk melihat cakupan
                            kerusakan yang kami tangani serta konsultasi langsung
                            dengan teknisi.
                        </p>
                    </div>
                    <Link
                        to="/layanan"
                        className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-xs transition hover:border-sky-300 hover:text-sky-700 md:self-auto"
                    >
                        <span>Semua Layanan</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {HIGHLIGHT_CATEGORIES.map((item) => {
                        const Icon = item.icon;
                        return (
                            <motion.article
                                key={item.title}
                                variants={itemVariants}
                                whileHover={{ y: -6 }}
                                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-soft transition-shadow duration-300 hover:border-sky-200 hover:shadow-card-hover"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                                            <Icon
                                                className="h-6 w-6"
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">
                                            {item.category}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 text-xl font-extrabold tracking-tight text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                                        {item.description}
                                    </p>

                                    <ul className="mt-5 space-y-2">
                                        {item.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-2 text-xs font-medium text-slate-700"
                                            >
                                                <CheckCircle2
                                                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-600"
                                                    aria-hidden="true"
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-6 border-t border-slate-100 pt-4">
                                    <motion.div whileTap={{ scale: 0.96 }}>
                                        <Link
                                            to={`/layanan?kategori=${encodeURIComponent(item.category)}`}
                                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-600"
                                        >
                                            <span>
                                                Lihat Layanan {item.category}
                                            </span>
                                            <ArrowRight
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </motion.div>
                                </div>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </section>

            {/* 4. Preview Galeri Hasil Kerja */}
            <section className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
                                Bukti Pengerjaan Nyata
                            </span>
                            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                Galeri Hasil Kerja Terbaru
                            </h2>
                            <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
                                Dokumentasi perbaikan unit pelanggan di workshop
                                Service Gen Z Bekasi Utara. Klik foto untuk
                                membaca catatan teknis pengerjaan.
                            </p>
                        </div>

                        <motion.div whileTap={{ scale: 0.96 }}>
                            <Link
                                to="/galeri"
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-sky-600/25 transition hover:brightness-105"
                            >
                                <span>Lihat Semua Galeri Foto</span>
                                <ArrowRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </Link>
                        </motion.div>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {latestPortfolios.map((portfolio) => (
                            <PortfolioCard
                                key={portfolio.id}
                                portfolio={portfolio}
                                variants={itemVariants}
                                onSelect={setSelectedPortfolio}
                            />
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 5. Banner Ajakan Konsultasi Langsung */}
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-white via-sky-50/60 to-white p-7 shadow-soft sm:p-12"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl"
                    />
                    <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#16A34A]">
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                                <span>Konsultasi Gratis Sebelum Servis</span>
                            </span>
                            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                                Perangkat Bermasalah? Konsultasikan Keluhan Anda
                                Langsung!
                            </h2>
                            <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                                Ceritakan keluhan Smartphone, Laptop/PC, Kulkas,
                                Mesin Cuci, TV, atau alat elektronik lainnya
                                lewat WhatsApp. Teknisi kami siap bantu cek
                                jujur dan transparan.
                            </p>
                        </div>

                        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                            <motion.a
                                href={heroWaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-green-600/25 transition hover:bg-[#15803D]"
                            >
                                <WhatsAppIcon className="h-5 w-5" />
                                <span>Chat WhatsApp Sekarang</span>
                            </motion.a>

                            <motion.div whileTap={{ scale: 0.96 }}>
                                <Link
                                    to="/lokasi"
                                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-base font-bold text-slate-800 transition hover:border-sky-300 hover:text-sky-700 sm:w-auto"
                                >
                                    <MapPin
                                        className="h-4 w-4 text-sky-600"
                                        aria-hidden="true"
                                    />
                                    <span>Lokasi Bekasi Utara</span>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </section>

            <PortfolioLightbox
                portfolio={selectedPortfolio}
                onClose={() => setSelectedPortfolio(null)}
            />
        </>
    );
}
