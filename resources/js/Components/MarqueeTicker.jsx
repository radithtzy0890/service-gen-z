import { motion } from 'framer-motion';
import {
    CheckCircle2,
    Laptop,
    ShieldCheck,
    Smartphone,
    Snowflake,
    Tv,
    Wrench,
} from 'lucide-react';

const TICKER_ITEMS = [
    { icon: Smartphone, text: 'Service Smartphone iPhone & Android' },
    { icon: CheckCircle2, text: 'Diagnosa Jujur & Transparan' },
    { icon: ShieldCheck, text: 'Bergaransi Resmi Toko' },
    { icon: Laptop, text: 'Service & Upgrade Laptop / PC' },
    { icon: Snowflake, text: 'Service Kulkas & Mesin Cuci Bekasi Utara' },
    { icon: Tv, text: 'TV & Peralatan Elektronik Umum' },
    { icon: Wrench, text: 'Konsultasi Kerusakan Gratis via WhatsApp' },
];

export default function MarqueeTicker() {
    const repeatedItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

    return (
        <div
            aria-label="Keunggulan Service Gen Z"
            className="relative overflow-hidden border-y border-slate-200/80 bg-white py-3.5"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24"
            />

            <motion.div
                className="flex w-max items-center"
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                    repeat: Infinity,
                    ease: 'linear',
                    duration: 30,
                }}
            >
                {repeatedItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={`${item.text}-${idx}`}
                            className="flex shrink-0 items-center gap-2.5 px-6 text-sm font-semibold text-slate-700"
                        >
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span>{item.text}</span>
                            <span
                                aria-hidden="true"
                                className="ml-4 h-1.5 w-1.5 rounded-full bg-sky-300"
                            />
                        </div>
                    );
                })}
            </motion.div>
        </div>
    );
}
