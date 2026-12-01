import { router, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Pencil, Plus, Trash2, Wrench, X } from 'lucide-react';
import { useState } from 'react';
import { SERVICE_CATEGORIES } from '@/utils/constants';
import { SERVICE_ICON_OPTIONS, ServiceIcon } from '@/utils/icons';

export default function ServiceManagerTab({ services = [] }) {
    const [editingService, setEditingService] = useState(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } =
        useForm({
            name: '',
            category: 'HP',
            description: '',
            icon_name: 'Smartphone',
        });

    const startEdit = (service) => {
        clearErrors();
        setEditingService(service);
        setData({
            name: service.name,
            category: service.category,
            description: service.description,
            icon_name: service.icon_name || 'Wrench',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingService(null);
        clearErrors();
        reset();
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingService) {
            put(route('admin.services.update', editingService.id), {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            });
            return;
        }

        post(route('admin.services.store'), {
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    };

    const handleDelete = (service) => {
        if (
            !window.confirm(
                `Hapus layanan "${service.name}" dari daftar layanan?`,
            )
        ) {
            return;
        }
        router.delete(route('admin.services.destroy', service.id), {
            preserveScroll: true,
        });
    };

    return (
        <div className="grid gap-8 lg:grid-cols-12">
            {/* Add / Edit Form */}
            <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft sm:p-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                                <Wrench className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h2 className="text-base font-extrabold tracking-tight text-slate-900">
                                    {editingService
                                        ? 'Edit Data Layanan'
                                        : 'Tambah Layanan Baru'}
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Kelola judul layanan &amp; daftar kerusakan
                                </p>
                            </div>
                        </div>

                        {editingService && (
                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                            >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Batal</span>
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                        <div>
                            <label
                                htmlFor="service-name"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Nama Layanan{' '}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="service-name"
                                name="name"
                                type="text"
                                required
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                placeholder="Contoh: Ganti LCD & Touchscreen HP"
                                className="mt-1.5 block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="service-category"
                                    className="block text-sm font-bold text-slate-800"
                                >
                                    Kategori{' '}
                                    <span className="text-red-500">*</span>
                                </label>
                                <select
                                    id="service-category"
                                    name="category"
                                    value={data.category}
                                    onChange={(e) =>
                                        setData('category', e.target.value)
                                    }
                                    className="mt-1.5 block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                                >
                                    {SERVICE_CATEGORIES.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                                {errors.category && (
                                    <p className="mt-1 text-xs font-semibold text-red-600">
                                        {errors.category}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="service-icon"
                                    className="block text-sm font-bold text-slate-800"
                                >
                                    Ikon Layanan
                                </label>
                                <div className="mt-1.5 flex items-center gap-2">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600">
                                        <ServiceIcon
                                            name={data.icon_name}
                                            className="h-5 w-5"
                                        />
                                    </span>
                                    <select
                                        id="service-icon"
                                        name="icon_name"
                                        value={data.icon_name}
                                        onChange={(e) =>
                                            setData('icon_name', e.target.value)
                                        }
                                        className="block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                                    >
                                        {SERVICE_ICON_OPTIONS.map((opt) => (
                                            <option
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="service-description"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Jenis Kerusakan &amp; Deskripsi{' '}
                                <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="service-description"
                                name="description"
                                rows={4}
                                required
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                placeholder="Jelaskan jenis kerusakan perangkat yang ditangani..."
                                className="mt-1.5 block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                            />
                            {errors.description && (
                                <p className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <motion.button
                            type="submit"
                            disabled={processing}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-4 py-3 text-sm font-bold text-white shadow-sm shadow-sky-600/25 transition hover:brightness-105 disabled:opacity-60"
                        >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            <span>
                                {processing
                                    ? 'Menyimpan...'
                                    : editingService
                                      ? 'Simpan Perubahan Layanan'
                                      : 'Tambah Layanan'}
                            </span>
                        </motion.button>
                    </form>
                </div>
            </div>

            {/* Service List */}
            <div className="lg:col-span-7">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                        Daftar Layanan ({services.length})
                    </h2>
                </div>

                {services.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                        Belum ada layanan terdaftar.
                    </div>
                ) : (
                    <div className="space-y-3.5">
                        {services.map((service) => (
                            <article
                                key={service.id}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
                            >
                                <div className="flex items-start gap-3.5">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600">
                                        <ServiceIcon
                                            name={service.icon_name}
                                            className="h-5 w-5"
                                        />
                                    </span>
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-bold text-slate-900">
                                                {service.name}
                                            </h3>
                                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                                                {service.category}
                                            </span>
                                        </div>
                                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => startEdit(service)}
                                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
                                    >
                                        <Pencil
                                            className="h-3.5 w-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>Edit</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(service)}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100"
                                    >
                                        <Trash2
                                            className="h-3.5 w-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>Hapus</span>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
