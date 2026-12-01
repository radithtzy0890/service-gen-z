import { Head, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, CheckCircle2, Wrench, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import PortfolioManagerTab from '@/Components/Admin/PortfolioManagerTab';
import ServiceManagerTab from '@/Components/Admin/ServiceManagerTab';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const ADMIN_TABS = [
    { id: 'gallery', label: 'Kelola Galeri Foto', icon: Camera },
    { id: 'services', label: 'Kelola Daftar Layanan', icon: Wrench },
];

export default function Dashboard({ portfolios = [], services = [] }) {
    const { flash } = usePage().props;
    const [activeTab, setActiveTab] = useState('gallery');
    const [flashMessage, setFlashMessage] = useState(null);

    useEffect(() => {
        if (flash?.success) {
            setFlashMessage({ type: 'success', text: flash.success });
        } else if (flash?.error) {
            setFlashMessage({ type: 'error', text: flash.error });
        }
    }, [flash]);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                            Dashboard Admin Workshop
                        </h1>
                        <p className="mt-1 text-sm text-slate-600">
                            Kelola dokumentasi foto perbaikan dan daftar layanan
                            Service Gen Z.
                        </p>
                    </div>

                    {/* Tab Switcher */}
                    <div
                        role="tablist"
                        aria-label="Menu Kelola Workshop"
                        className="inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1"
                    >
                        {ADMIN_TABS.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                                        active
                                            ? 'text-white'
                                            : 'text-slate-600 hover:text-slate-900'
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="adminTab"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 420,
                                                damping: 32,
                                            }}
                                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 shadow-sm shadow-sky-600/25"
                                        />
                                    )}
                                    <Icon
                                        className="relative z-10 h-4 w-4"
                                        aria-hidden="true"
                                    />
                                    <span className="relative z-10">
                                        {tab.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            }
        >
            <Head title="Dashboard Admin" />

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Flash Notification */}
                <AnimatePresence>
                    {flashMessage && (
                        <motion.div
                            role="status"
                            aria-live="polite"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className={`mb-6 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-xs ${
                                flashMessage.type === 'error'
                                    ? 'border-red-200 bg-red-50 text-red-800'
                                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            }`}
                        >
                            <div className="flex items-center gap-2.5">
                                <CheckCircle2
                                    className="h-5 w-5 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{flashMessage.text}</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFlashMessage(null)}
                                aria-label="Tutup notifikasi"
                                className="rounded-lg p-1 hover:bg-black/5"
                            >
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                    >
                        {activeTab === 'gallery' ? (
                            <PortfolioManagerTab portfolios={portfolios} />
                        ) : (
                            <ServiceManagerTab services={services} />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </AuthenticatedLayout>
    );
}
