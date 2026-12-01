import { Link } from '@inertiajs/react';
import BrandLogo from '@/Components/BrandLogo';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] bg-dot-matrix px-4 py-10">
            <div className="mb-6 text-center">
                <Link href="/" className="inline-flex rounded-xl p-1">
                    <BrandLogo />
                </Link>
                <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Portal Admin Workshop
                </p>
            </div>

            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/90 bg-white px-6 py-7 shadow-soft sm:px-8">
                {children}
            </div>

            <div className="mt-6 text-center">
                <Link
                    href="/"
                    className="text-xs font-semibold text-slate-500 transition hover:text-sky-600"
                >
                    &larr; Kembali ke Beranda Service Gen Z
                </Link>
            </div>
        </div>
    );
}
