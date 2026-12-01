export const BUSINESS_INFO = {
    name: 'Service Gen Z',
    tagline: 'Workshop Elektronik • Bekasi Utara',
    whatsappNumber: '6283851114661',
    whatsappDisplay: '+62 838-5111-4661',
    whatsappLocalDisplay: '0838-5111-4661',
    instagramHandle: '@service.gen.z',
    instagramUrl: 'https://www.instagram.com/service.gen.z/',
    address: 'Jl. Perjuangan / Area Teluk Pucung & Harapan Baru, Bekasi Utara, Kota Bekasi, Jawa Barat 17121',
    shortLocation: 'Bekasi Utara, Kota Bekasi',
    operatingHours: 'Buka Setiap Hari • Senin – Minggu',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Bekasi+Utara+Kota+Bekasi',
    mapsEmbedUrl: 'https://www.google.com/maps?q=Bekasi%20Utara,%20Kota%20Bekasi&z=13&output=embed',
};

export const CATEGORIES = ['Semua', 'HP', 'Laptop', 'Elektronik Rumah Tangga'];

export const SERVICE_CATEGORIES = ['HP', 'Laptop', 'Elektronik Rumah Tangga'];

export function getWhatsAppUrl(
    message = 'Halo Service Gen Z, saya mau konsultasi perbaikan perangkat',
) {
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
