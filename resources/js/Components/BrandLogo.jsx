import { Cpu } from 'lucide-react';

export default function BrandLogo({ className = '', showSubtitle = true }) {
    return (
        <span className={`inline-flex items-center gap-2.5 ${className}`}>
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-sky-500 text-white shadow-sm shadow-sky-600/25">
                <Cpu className="h-5 w-5" aria-hidden="true" />
                <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                    aria-hidden="true"
                />
            </span>
            <span className="flex flex-col leading-none">
                <span className="text-base font-extrabold tracking-tight text-slate-900">
                    Service <span className="text-sky-600">Gen Z</span>
                </span>
                {showSubtitle && (
                    <span className="mt-0.5 text-[11px] font-medium text-slate-500">
                        Bekasi Utara
                    </span>
                )}
            </span>
        </span>
    );
}
