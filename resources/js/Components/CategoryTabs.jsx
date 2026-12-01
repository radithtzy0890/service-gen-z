import { motion } from 'framer-motion';
import { CATEGORIES } from '@/utils/constants';

export default function CategoryTabs({
    activeCategory,
    onChange,
    layoutId = 'categoryTab',
    counts = null,
}) {
    return (
        <div
            role="tablist"
            aria-label="Filter kategori perangkat"
            className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-sm"
        >
            {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const count = counts ? counts[category] : null;

                return (
                    <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChange(category)}
                        className={`relative inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                            isActive
                                ? 'text-white'
                                : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                        {isActive && (
                            <motion.span
                                layoutId={layoutId}
                                transition={{
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 32,
                                }}
                                className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 shadow-sm shadow-sky-600/25"
                            />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                            <span>{category}</span>
                            {count !== null && count !== undefined && (
                                <span
                                    className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                                        isActive
                                            ? 'bg-white/20 text-white'
                                            : 'bg-slate-100 text-slate-600'
                                    }`}
                                >
                                    {count}
                                </span>
                            )}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
