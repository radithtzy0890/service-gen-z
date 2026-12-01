import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Wrench, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { getWhatsAppUrl } from '@/utils/constants';
import { WhatsAppIcon } from '@/utils/icons';

export default function PortfolioLightbox({ portfolio, onClose }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (portfolio && !dialog.open) {
            dialog.showModal();
        } else if (!portfolio && dialog.open) {
            dialog.close();
        }
    }, [portfolio]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            onClose();
        };

        let pressedOutside = false;
        const isOutside = (event) => {
            const rect = dialog.getBoundingClientRect();
            return (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            );
        };

        const handlePointerDown = (event) => {
            if (!('closedBy' in HTMLDialogElement.prototype)) {
                pressedOutside = isOutside(event);
            }
        };

        const handlePointerUp = (event) => {
            if (
                !('closedBy' in HTMLDialogElement.prototype) &&
                pressedOutside &&
                isOutside(event)
            ) {
                dialog.close();
            }
            pressedOutside = false;
        };

        dialog.addEventListener('close', handleClose);
        dialog.addEventListener('pointerdown', handlePointerDown);
        dialog.addEventListener('pointerup', handlePointerUp);

        return () => {
            dialog.removeEventListener('close', handleClose);
            dialog.removeEventListener('pointerdown', handlePointerDown);
            dialog.removeEventListener('pointerup', handlePointerUp);
        };
    }, [onClose]);

    const waHref = portfolio
        ? getWhatsAppUrl(
              `Halo Service Gen Z, saya mau konsultasi perbaikan serupa seperti "${portfolio.device_name}" (${portfolio.issue_summary}).`,
          )
        : '#';

    return (
        <dialog
            ref={dialogRef}
            closedby="any"
            aria-labelledby="lightbox-device-title"
            className="m-auto w-[min(92vw,56rem)] max-h-[90dvh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
        >
            <AnimatePresence mode="wait">
                {portfolio && (
                    <motion.div
                        key={portfolio.id}
                        initial={{ opacity: 0, scale: 0.97, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="relative grid md:grid-cols-12"
                    >
                        <button
                            type="button"
                            onClick={() => dialogRef.current?.close()}
                            aria-label="Tutup lightbox"
                            autoFocus
                            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-sm backdrop-blur-xs transition hover:bg-slate-100 hover:text-slate-900"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>

                        {/* Left Image Frame */}
                        <div className="bg-slate-100 md:col-span-7">
                            <div className="relative aspect-[4/3] h-full w-full overflow-hidden">
                                <img
                                    src={portfolio.image_url}
                                    alt={portfolio.device_name}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right Details */}
                        <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-5">
                            <div>
                                <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
                                    {portfolio.category}
                                </span>

                                <h1
                                    id="lightbox-device-title"
                                    className="mt-4 pr-8 text-xl font-extrabold tracking-tight text-slate-900"
                                >
                                    {portfolio.device_name}
                                </h1>

                                <p className="mt-2 text-sm font-medium text-sky-700">
                                    {portfolio.issue_summary}
                                </p>

                                <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                                        <Wrench
                                            className="h-3.5 w-3.5 text-sky-600"
                                            aria-hidden="true"
                                        />
                                        <span>Catatan Teknisi</span>
                                    </div>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                                        {portfolio.technician_note}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 space-y-3 border-t border-slate-100 pt-4">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <ShieldCheck
                                        className="h-4 w-4 text-sky-600"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        Dicek jujur sebelum eksekusi •
                                        Bergaransi resmi toko
                                    </span>
                                </div>

                                <motion.a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileTap={{ scale: 0.96 }}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-green-600/20 transition hover:bg-[#15803D]"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    <span>
                                        Konsultasi Kerusakan Serupa via WA
                                    </span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </dialog>
    );
}
