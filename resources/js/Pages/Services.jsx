import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ClipboardCheck, ShieldCheck, Wrench } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryTabs from '@/Components/CategoryTabs';
import PageTitle from '@/Components/PageTitle';
import ServiceCard from '@/Components/ServiceCard';
import { SERVICES_DATA } from '@/data/serviceData';
import { CATEGORIES } from '@/utils/constants';

const TRANSPARENCY_STEPS = [
    {
        icon: ClipboardCheck,
        title: '1. Cek & Diagnosa Jujur',
        desc: 'Unit diperiksa menyeluruh agar sumber kerusakan jelas dan tepat sasaran.',
    },
    {
        icon: CheckCircle2,
        title: '2. Konfirmasi Transparan',
        desc: 'Pengerjaan baru dimulai setelah kondisi kerusakan dan solusi disepakati bersama.',
    },
    {
        icon: ShieldCheck,
        title: '3. Pengerjaan Rapi & Garansi',
        desc: 'Pengujian lengkap sebelum serah terima disertai garansi resmi toko.',
    },
];

export default function Services() {
    const [searchParams, setSearchParams] = useSearchParams();
    const queryCategory = searchParams.get('kategori') || 'Semua';

    const [activeCategory, setActiveCategory] = useState(
        CATEGORIES.includes(queryCategory) ? queryCategory : 'Semua',
    );

    useEffect(() => {
        if (CATEGORIES.includes(queryCategory)) {
            setActiveCategory(queryCategory);
        } else {
            setActiveCategory('Semua');
        }
    }, [queryCategory]);

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        if (category === 'Semua') {
            setSearchParams({});
        } else {
            setSearchParams({ kategori: category });
        }
    };

    const categoryCounts = useMemo(() => {
        const counts = { Semua: SERVICES_DATA.length };
        for (const cat of CATEGORIES) {
            if (cat !== 'Semua') {
                counts[cat] = SERVICES_DATA.filter(
                    (s) => s.category === cat,
                ).length;
            }
        }
        return counts;
    }, []);

    const filteredServices = useMemo(() => {
        if (activeCategory === 'Semua') return SERVICES_DATA;
        return SERVICES_DATA.filter(
            (service) => service.category === activeCategory,
        );
    }, [activeCategory]);

    return (
        <>
            <PageTitle title="Daftar Layanan Perbaikan" />

            {/* Header */}
            <section className="border-b border-slate-200/80 bg-white bg-dot-matrix py-14 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold text-sky-700">
                            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Transparansi Diagnosa &amp; Perbaikan</span>
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Daftar Layanan Service Gen Z
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                            Kami menangani perbaikan Smartphone, Laptop/PC,
                            Kulkas, Mesin Cuci, TV, hingga peralatan elektronik
                            umum lainnya. Setiap perangkat dicek secara jujur
                            sebelum pengerjaan dimulai.
                        </p>
                    </div>

                    {/* 3-Step Transparency Strip */}
                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {TRANSPARENCY_STEPS.map((step) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={step.title}
                                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xs"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                                        <Icon
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div>
                                        <h2 className="text-sm font-bold text-slate-900">
                                            {step.title}
                                        </h2>
                                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Filter & Service Cards */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <CategoryTabs
                        activeCategory={activeCategory}
                        onChange={handleCategoryChange}
                        layoutId="categoryTab"
                        counts={categoryCounts}
                    />
                    <p className="text-sm font-medium text-slate-500">
                        Menampilkan{' '}
                        <span className="font-bold text-slate-900">
                            {filteredServices.length}
                        </span>{' '}
                        layanan
                    </p>
                </div>

                {filteredServices.length === 0 ? (
                    <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                        <p className="text-base font-semibold text-slate-700">
                            Belum ada layanan di kategori ini.
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Silakan pilih kategori lain atau konsultasikan
                            langsung melalui WhatsApp.
                        </p>
                    </div>
                ) : (
                    <motion.div
                        layout
                        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredServices.map((service) => (
                                <ServiceCard
                                    key={service.id}
                                    service={service}
                                />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </section>
        </>
    );
}
