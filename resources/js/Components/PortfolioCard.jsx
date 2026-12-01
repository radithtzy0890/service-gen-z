import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';

export default function PortfolioCard({
    portfolio,
    onSelect,
    variants = null,
}) {
    return (
        <motion.article
            layout
            variants={variants}
            initial={variants ? undefined : { opacity: 0, y: 16 }}
            animate={variants ? undefined : { opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-soft transition-shadow duration-300 hover:border-sky-200 hover:shadow-card-hover"
        >
            <button
                type="button"
                onClick={() => onSelect(portfolio)}
                aria-label={`Lihat detail perbaikan ${portfolio.device_name}`}
                className="flex h-full flex-col text-left focus-visible:rounded-xl"
            >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                    <img
                        src={portfolio.image_url}
                        alt={portfolio.device_name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-75"
                    />

                    {/* Top-left Category Badge */}
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-sm backdrop-blur-xs">
                        {portfolio.category}
                    </span>

                    {/* Top-right Expand Cue */}
                    <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/55 text-white opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100"
                    >
                        <Expand className="h-4 w-4" />
                    </span>
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <h3 className="line-clamp-1 text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-sky-700">
                        {portfolio.device_name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {portfolio.issue_summary}
                    </p>
                    <span className="mt-3 inline-flex items-center text-xs font-semibold text-sky-600">
                        Lihat catatan teknisi &rarr;
                    </span>
                </div>
            </button>
        </motion.article>
    );
}
