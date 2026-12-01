import { AnimatePresence, motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryTabs from '@/Components/CategoryTabs';
import PageTitle from '@/Components/PageTitle';
import PortfolioCard from '@/Components/PortfolioCard';
import PortfolioLightbox from '@/Components/PortfolioLightbox';
import { PORTFOLIOS_DATA } from '@/data/serviceData';
import { CATEGORIES } from '@/utils/constants';

export default function Gallery() {
    const [searchParams, setSearchParams] = useSearchParams();
    const queryCategory = searchParams.get('kategori') || 'Semua';

    const [activeCategory, setActiveCategory] = useState(
        CATEGORIES.includes(queryCategory) ? queryCategory : 'Semua',
    );
    const [selectedPortfolio, setSelectedPortfolio] = useState(null);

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
        const counts = { Semua: PORTFOLIOS_DATA.length };
        for (const cat of CATEGORIES) {
            if (cat !== 'Semua') {
                counts[cat] = PORTFOLIOS_DATA.filter(
                    (p) => p.category === cat,
                ).length;
            }
        }
        return counts;
    }, []);

    const filteredPortfolios = useMemo(() => {
        if (activeCategory === 'Semua') return PORTFOLIOS_DATA;
        return PORTFOLIOS_DATA.filter(
            (item) => item.category === activeCategory,
        );
    }, [activeCategory]);

    return (
        <>
            <PageTitle title="Galeri Foto Hasil Perbaikan" />

            {/* Header */}
            <section className="border-b border-slate-200/80 bg-white bg-dot-matrix py-14 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold text-sky-700">
                            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Dokumentasi Workshop</span>
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Galeri Hasil Kerja Teknisi
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                            Portofolio nyata perbaikan HP, Laptop, hingga Kulkas
                            &amp; Mesin Cuci di Bekasi Utara. Klik kartu foto
                            untuk melihat ukuran penuh serta catatan teknis
                            pengerjaan.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filter & Photo Grid */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <CategoryTabs
                        activeCategory={activeCategory}
                        onChange={handleCategoryChange}
                        layoutId="galleryCategoryTab"
                        counts={categoryCounts}
                    />
                    <p className="text-sm font-medium text-slate-500">
                        Menampilkan{' '}
                        <span className="font-bold text-slate-900">
                            {filteredPortfolios.length}
                        </span>{' '}
                        dokumentasi
                    </p>
                </div>

                {filteredPortfolios.length === 0 ? (
                    <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                        <p className="text-base font-semibold text-slate-700">
                            Belum ada foto dokumentasi pada kategori ini.
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Pilih kategori lain untuk melihat hasil perbaikan
                            lainnya.
                        </p>
                    </div>
                ) : (
                    <motion.div
                        layout
                        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredPortfolios.map((portfolio) => (
                                <PortfolioCard
                                    key={portfolio.id}
                                    portfolio={portfolio}
                                    onSelect={setSelectedPortfolio}
                                />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </section>

            <PortfolioLightbox
                portfolio={selectedPortfolio}
                onClose={() => setSelectedPortfolio(null)}
            />
        </>
    );
}
