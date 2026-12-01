import { AnimatePresence, motion } from 'framer-motion';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, MapPin, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import BrandLogo from '@/Components/BrandLogo';
import FloatingWhatsApp from '@/Components/FloatingWhatsApp';
import { BUSINESS_INFO, getWhatsAppUrl } from '@/utils/constants';
import { InstagramIcon, WhatsAppIcon } from '@/utils/icons';

const NAV_ITEMS = [
    { label: 'Beranda', href: '/' },
    { label: 'Layanan', href: '/layanan' },
    { label: 'Galeri Foto', href: '/galeri' },
    { label: 'Lokasi', href: '/lokasi' },
];

export default function MainLayout({ children }) {
    const { url, props } = usePage();
    const user = props?.auth?.user;
    const pathKey = url.split('?')[0] || '/';
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathKey]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const isActiveNav = (itemHref) => {
        if (itemHref === '/') {
            return pathKey === '/';
        }
        return pathKey.startsWith(itemHref);
    };

    const generalWaUrl = getWhatsAppUrl(
        'Halo Service Gen Z, saya mau konsultasi perbaikan perangkat',
    );

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
            >
                Langsung ke konten utama
            </a>

            {/* Sticky Glassmorphism Navbar */}
            <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="rounded-lg focus-visible:outline-sky-600"
                        aria-label="Service Gen Z Beranda"
                    >
                        <BrandLogo />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Navigasi Utama"
                        className="hidden items-center gap-1 md:flex"
                    >
                        {NAV_ITEMS.map((item) => {
                            const active = isActiveNav(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                                        active
                                            ? 'text-sky-700'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="activeNav"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 420,
                                                damping: 32,
                                            }}
                                            className="absolute inset-0 -z-10 rounded-full border border-sky-200/80 bg-sky-50"
                                        />
                                    )}
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop Right Actions */}
                    <div className="hidden items-center gap-2.5 md:flex">
                        {user && (
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
                            >
                                <LayoutDashboard
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                />
                                <span>Admin</span>
                            </Link>
                        )}
                        <motion.a
                            href={generalWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-green-600/20 transition hover:bg-[#15803D]"
                        >
                            <WhatsAppIcon className="h-4 w-4" />
                            <span>Konsultasi WA</span>
                        </motion.a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-nav-drawer"
                        aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 md:hidden"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-5 w-5" aria-hidden="true" />
                        ) : (
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        )}
                    </button>
                </div>

                {/* Responsive Mobile Drawer */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                onClick={() => setMobileMenuOpen(false)}
                                className="fixed inset-0 top-16 z-30 bg-slate-900/30 backdrop-blur-xs md:hidden"
                                aria-hidden="true"
                            />
                            <motion.div
                                id="mobile-nav-drawer"
                                initial={{ opacity: 0, y: -12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{
                                    duration: 0.22,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="absolute inset-x-0 top-16 z-40 border-b border-slate-200 bg-white/95 px-4 pb-6 pt-3 shadow-xl backdrop-blur-md md:hidden"
                            >
                                <nav
                                    aria-label="Navigasi Mobile"
                                    className="flex flex-col gap-1.5"
                                >
                                    {NAV_ITEMS.map((item) => {
                                        const active = isActiveNav(item.href);
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition ${
                                                    active
                                                        ? 'border border-sky-200/70 bg-sky-50 text-sky-700'
                                                        : 'text-slate-700 hover:bg-slate-50'
                                                }`}
                                            >
                                                <span>{item.label}</span>
                                                {active && (
                                                    <span className="h-2 w-2 rounded-full bg-sky-600" />
                                                )}
                                            </Link>
                                        );
                                    })}
                                </nav>

                                <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                                    <a
                                        href={generalWaUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm"
                                    >
                                        <WhatsAppIcon className="h-4 w-4" />
                                        <span>
                                            Konsultasi WhatsApp (
                                            {BUSINESS_INFO.whatsappLocalDisplay})
                                        </span>
                                    </a>

                                    {user ? (
                                        <Link
                                            href="/dashboard"
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700"
                                        >
                                            <LayoutDashboard
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                            <span>Dashboard Admin</span>
                                        </Link>
                                    ) : (
                                        <Link
                                            href="/login"
                                            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600"
                                        >
                                            Login Admin Workshop
                                        </Link>
                                    )}
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </header>

            {/* Page Content with Smooth Page Transition */}
            <AnimatePresence
                mode="wait"
                initial={false}
                onExitComplete={() =>
                    window.scrollTo({ top: 0, behavior: 'instant' })
                }
            >
                <motion.main
                    id="main-content"
                    key={pathKey}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1"
                >
                    {children}
                </motion.main>
            </AnimatePresence>

            {/* Footer */}
            <footer className="border-t border-slate-200/80 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                        <div className="space-y-4">
                            <BrandLogo />
                            <p className="text-sm leading-relaxed text-slate-600">
                                Workshop spesialis perbaikan Smartphone,
                                Laptop/PC, dan Peralatan Elektronik Rumah Tangga
                                di Bekasi Utara. Pengecekan jujur, pengerjaan
                                rapi, dan bergaransi resmi toko.
                            </p>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                                Navigasi Cepat
                            </h2>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                {NAV_ITEMS.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-slate-600 transition hover:text-sky-600"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                                Kategori Perbaikan
                            </h2>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                <li>
                                    <Link
                                        href="/layanan?kategori=HP"
                                        className="text-slate-600 transition hover:text-sky-600"
                                    >
                                        Smartphone &amp; Perangkat Mobile
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/layanan?kategori=Laptop"
                                        className="text-slate-600 transition hover:text-sky-600"
                                    >
                                        Laptop, PC &amp; Motherboard
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/layanan?kategori=Elektronik%20Rumah%20Tangga"
                                        className="text-slate-600 transition hover:text-sky-600"
                                    >
                                        Kulkas, Mesin Cuci, TV &amp; Elektronik
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                                Workshop &amp; Kontak
                            </h2>
                            <ul className="mt-4 space-y-3 text-sm text-slate-600">
                                <li className="flex items-start gap-2.5">
                                    <MapPin
                                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-600"
                                        aria-hidden="true"
                                    />
                                    <span>{BUSINESS_INFO.shortLocation}</span>
                                </li>
                                <li>
                                    <a
                                        href={generalWaUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2.5 text-slate-600 transition hover:text-[#16A34A]"
                                    >
                                        <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#16A34A]" />
                                        <span>
                                            {BUSINESS_INFO.whatsappDisplay}
                                        </span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={BUSINESS_INFO.instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2.5 text-slate-600 transition hover:text-pink-600"
                                    >
                                        <InstagramIcon className="h-4 w-4 shrink-0 text-pink-600" />
                                        <span>
                                            {BUSINESS_INFO.instagramHandle}
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
                        <p>
                            &copy; {new Date().getFullYear()} Service Gen Z —
                            Bekasi Utara. Semua hak cipta dilindungi.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link
                                href={user ? '/dashboard' : '/login'}
                                className="font-medium text-slate-500 transition hover:text-sky-600"
                            >
                                {user ? 'Dashboard Admin' : 'Admin Workshop'}
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>

            <FloatingWhatsApp />
        </div>
    );
}
