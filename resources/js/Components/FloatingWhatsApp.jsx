import { motion } from 'framer-motion';
import { getWhatsAppUrl } from '@/utils/constants';
import { WhatsAppIcon } from '@/utils/icons';

export default function FloatingWhatsApp() {
    const waHref = getWhatsAppUrl(
        'Halo Service Gen Z, saya mau konsultasi perbaikan perangkat',
    );

    return (
        <div
            className="fixed right-4 z-40 flex items-center gap-3 sm:right-6"
            style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
        >
            <motion.a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat Teknisi Sekarang via WhatsApp"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/30 transition-colors hover:bg-[#15803D]"
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full bg-[#25D366]/35 animate-ping"
                    style={{ animationDuration: '2.6s' }}
                />
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs">
                    <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span className="relative hidden sm:inline">
                    Chat Teknisi Sekarang
                </span>
                <span className="relative sm:hidden">Chat WA</span>
            </motion.a>
        </div>
    );
}
