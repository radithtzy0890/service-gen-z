import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { getWhatsAppUrl } from '@/utils/constants';
import { ServiceIcon, WhatsAppIcon } from '@/utils/icons';

const CATEGORY_CHECKLIST = {
    HP: [
        'Layar pecah / bergaris / ghost touch',
        'Baterai drop, kembung, atau port cas longgar',
        'HP mati total, kena air, atau bootloop',
    ],
    Laptop: [
        'Upgrade SSD & RAM tanpa hapus data',
        'Laptop lemot, overheat, atau kipas berisik',
        'Motherboard mati total, keyboard & layar error',
    ],
    'Elektronik Rumah Tangga': [
        'Kulkas tidak dingin, bocor pipa, & isi freon',
        'Mesin cuci error modul / pembuangan macet',
        'TV LED, kipas, microwave & elektronik umum',
    ],
};

export default function ServiceCard({ service, variants = null }) {
    const waUrl = getWhatsAppUrl(
        `Halo Service Gen Z, saya mau konsultasi perbaikan ${service.name} (${service.category}).`,
    );

    const checklist = CATEGORY_CHECKLIST[service.category] || [];

    return (
        <motion.article
            layout
            variants={variants}
            initial={variants ? undefined : { opacity: 0, y: 16 }}
            animate={variants ? undefined : { opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-soft transition-shadow duration-300 hover:border-sky-200 hover:shadow-card-hover"
        >
            <div>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                        <ServiceIcon
                            name={service.icon_name}
                            className="h-6 w-6"
                        />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                        {service.category}
                    </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                    {service.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                </p>

                {checklist.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                        {checklist.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-2 text-xs font-medium text-slate-600"
                            >
                                <CheckCircle2
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
                <motion.a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-base font-semibold text-white shadow-sm shadow-green-600/20 transition hover:bg-[#15803D]"
                >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Konsultasi Kerusakan via WA</span>
                </motion.a>
            </div>
        </motion.article>
    );
}
