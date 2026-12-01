import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Clock,
    ExternalLink,
    MapPin,
    Navigation,
    Phone,
    Truck,
} from 'lucide-react';
import MainLayout from '@/Layouts/MainLayout';
import { BUSINESS_INFO, getWhatsAppUrl } from '@/utils/constants';
import { InstagramIcon, WhatsAppIcon } from '@/utils/icons';

export default function Location() {
    const waUrl = getWhatsAppUrl(
        'Halo Service Gen Z Bekasi Utara, saya mau konsultasi perbaikan atau tanya lokasi workshop.',
    );

    return (
        <>
            <Head title="Lokasi Workshop & Kontak Bekasi Utara" />

            {/* Header */}
            <section className="border-b border-slate-200/80 bg-white bg-dot-matrix py-14 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-bold text-sky-700">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Kunjungi Workshop atau Konsultasi Online</span>
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Lokasi &amp; Kontak Bekasi Utara
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                            Datang langsung ke workshop Service Gen Z untuk
                            pengecekan perangkat secara transparan, atau hubungi
                            kami lewat WhatsApp untuk layanan antar-jemput dan
                            kunjungan teknisi ke rumah.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2-Column Balanced Layout */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="grid items-stretch gap-8 lg:grid-cols-12">
                    {/* Left Column: Workshop Info Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft sm:p-8 lg:col-span-5"
                    >
                        <div>
                            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                                Workshop Service Gen Z
                            </h2>
                            <p className="mt-1.5 text-sm text-slate-500">
                                Pusat perbaikan Smartphone, Laptop/PC &amp;
                                Elektronik Rumah Tangga
                            </p>

                            <dl className="mt-6 space-y-5">
                                <div className="flex items-start gap-3.5">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                                        <MapPin
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div>
                                        <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Alamat Area Workshop
                                        </dt>
                                        <dd className="mt-1 text-sm font-medium leading-relaxed text-slate-800">
                                            {BUSINESS_INFO.address}
                                        </dd>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                                        <Clock
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div>
                                        <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Jadwal Layanan
                                        </dt>
                                        <dd className="mt-1 text-sm font-semibold text-slate-800">
                                            {BUSINESS_INFO.operatingHours}
                                        </dd>
                                        <dd className="mt-0.5 text-xs text-slate-500">
                                            Disarankan chat WhatsApp sebelum
                                            datang agar teknisi siap menangani.
                                        </dd>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
                                        <Phone
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div>
                                        <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            WhatsApp Teknisi
                                        </dt>
                                        <dd className="mt-1 text-sm font-bold text-slate-900">
                                            {BUSINESS_INFO.whatsappLocalDisplay}{' '}
                                            ({BUSINESS_INFO.whatsappDisplay})
                                        </dd>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                                        <Truck
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div>
                                        <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Antar-Jemput &amp; Home Service
                                        </dt>
                                        <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                                            Tersedia layanan antar-jemput unit
                                            HP/Laptop area Bekasi Utara serta
                                            kunjungan teknisi ke rumah untuk
                                            servis kulkas, mesin cuci, dan TV.
                                        </dd>
                                    </div>
                                </div>
                            </dl>
                        </div>

                        {/* Direct Contact Buttons */}
                        <div className="mt-8 space-y-3 border-t border-slate-100 pt-6">
                            <motion.a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileTap={{ scale: 0.96 }}
                                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-green-600/20 transition hover:bg-[#15803D]"
                            >
                                <WhatsAppIcon className="h-5 w-5" />
                                <span>
                                    Chat WhatsApp (
                                    {BUSINESS_INFO.whatsappLocalDisplay})
                                </span>
                            </motion.a>

                            <motion.a
                                href={BUSINESS_INFO.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileTap={{ scale: 0.96 }}
                                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-pink-300 hover:bg-pink-50/40 hover:text-pink-700"
                            >
                                <InstagramIcon className="h-4 w-4 text-pink-600" />
                                <span>
                                    Kunjungi Instagram{' '}
                                    {BUSINESS_INFO.instagramHandle}
                                </span>
                                <ExternalLink
                                    className="h-3.5 w-3.5 text-slate-400"
                                    aria-hidden="true"
                                />
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Right Column: Interactive Google Maps Embed */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.4,
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col justify-between gap-4 lg:col-span-7"
                    >
                        <div className="flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
                            <iframe
                                title="Peta Lokasi Workshop Service Gen Z di Bekasi Utara"
                                src={BUSINESS_INFO.mapsEmbedUrl}
                                className="h-[380px] w-full border-0 sm:h-[460px] lg:h-full lg:min-h-[460px]"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                            />
                        </div>

                        <motion.a
                            href={BUSINESS_INFO.mapsQueryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={{ scale: 0.96 }}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm shadow-sky-600/25 transition hover:brightness-105"
                        >
                            <Navigation
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                            <span>Buka Rute di Google Maps</span>
                            <ExternalLink
                                className="h-4 w-4"
                                aria-hidden="true"
                            />
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </>
    );
}

Location.layout = (page) => <MainLayout>{page}</MainLayout>;
