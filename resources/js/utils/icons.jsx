import {
    BatteryCharging,
    Cpu,
    Fan,
    HardDrive,
    Laptop,
    Monitor,
    ShieldCheck,
    Smartphone,
    Snowflake,
    Tv,
    Wrench,
    Zap,
} from 'lucide-react';

export const SERVICE_ICON_MAP = {
    Smartphone,
    BatteryCharging,
    HardDrive,
    Laptop,
    Snowflake,
    Wrench,
    Cpu,
    Monitor,
    Zap,
    ShieldCheck,
    Tv,
    Fan,
};

export const SERVICE_ICON_OPTIONS = [
    { value: 'Smartphone', label: 'Smartphone / Layar' },
    { value: 'BatteryCharging', label: 'Baterai / Charger' },
    { value: 'Laptop', label: 'Laptop / PC' },
    { value: 'HardDrive', label: 'SSD / Storage' },
    { value: 'Cpu', label: 'Motherboard / IC' },
    { value: 'Snowflake', label: 'Kulkas / Pendingin' },
    { value: 'Tv', label: 'TV / Elektronik Umum' },
    { value: 'Fan', label: 'Mesin Cuci / Kipas' },
    { value: 'Wrench', label: 'Perbaikan Umum' },
    { value: 'Zap', label: 'Kelistrikan / Power' },
];

export function ServiceIcon({ name, className = 'h-6 w-6' }) {
    const IconComponent = SERVICE_ICON_MAP[name] || Wrench;
    return <IconComponent className={className} aria-hidden="true" />;
}

/**
 * Official WhatsApp glyph (phone handset inside WhatsApp speech bubble).
 */
export function WhatsAppIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={className}
        >
            <path d="M12.031 2C6.504 2 2.008 6.496 2.008 12.023c0 1.766.462 3.49 1.339 5.01L2 22l5.093-1.334a9.98 9.98 0 0 0 4.938 1.304h.004c5.524 0 10.02-4.496 10.024-10.023C22.063 6.496 17.559 2 12.031 2Zm5.829 14.236c-.246.694-1.434 1.326-1.99 1.41-.51.076-1.156.108-1.865-.118-.43-.137-.982-.32-1.69-.626-2.974-1.285-4.916-4.283-5.064-4.48-.148-.198-1.21-1.61-1.21-3.071 0-1.462.767-2.181 1.038-2.478.272-.297.593-.371.79-.371.198 0 .396.002.569.01.183.009.428-.07.67.511.246.593.84 2.055.914 2.203.074.149.124.322.025.52-.099.198-.148.322-.297.495-.148.173-.312.387-.445.52-.148.148-.303.309-.13.606.173.297.768 1.267 1.65 2.052 1.133 1.01 2.088 1.324 2.385 1.472.297.148.47.124.643-.074.173-.198.742-.866.94-1.163.198-.297.396-.248.668-.149.272.099 1.732.817 2.029.966.297.148.495.222.569.346.074.124.074.718-.172 1.412Z" />
        </svg>
    );
}

/**
 * Official Instagram glyph (rounded square camera with lens & dot).
 */
export function InstagramIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <rect
                x="2.25"
                y="2.25"
                width="19.5"
                height="19.5"
                rx="5.5"
                stroke="currentColor"
                strokeWidth="2"
            />
            <circle
                cx="12"
                cy="12"
                r="4.25"
                stroke="currentColor"
                strokeWidth="2"
            />
            <circle cx="17.5" cy="6.5" r="1.35" fill="currentColor" />
        </svg>
    );
}
