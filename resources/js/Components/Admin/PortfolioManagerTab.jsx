import { router, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Camera, ImagePlus, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SERVICE_CATEGORIES } from '@/utils/constants';

export default function PortfolioManagerTab({ portfolios = [] }) {
    const [editingItem, setEditingItem] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const fileInputRef = useRef(null);

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            device_name: '',
            issue_summary: '',
            category: 'HP',
            technician_note: '',
            image: null,
        });

    useEffect(() => {
        return () => {
            if (previewUrl && previewUrl.startsWith('blob:')) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        setData('image', file);

        if (previewUrl && previewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(previewUrl);
        }

        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setPreviewUrl(editingItem ? editingItem.image_url : null);
        }
    };

    const startEdit = (item) => {
        clearErrors();
        setEditingItem(item);
        setData({
            device_name: item.device_name,
            issue_summary: item.issue_summary,
            category: item.category,
            technician_note: item.technician_note,
            image: null,
        });
        setPreviewUrl(item.image_url);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingItem(null);
        clearErrors();
        reset();
        if (previewUrl && previewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(previewUrl);
        }
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingItem) {
            router.post(
                route('admin.portfolios.update', editingItem.id),
                {
                    ...data,
                    _method: 'put',
                },
                {
                    forceFormData: true,
                    preserveScroll: true,
                    onSuccess: () => cancelEdit(),
                },
            );
            return;
        }

        post(route('admin.portfolios.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    };

    const handleDelete = (item) => {
        if (
            !window.confirm(
                `Hapus dokumentasi "${item.device_name}" dari galeri?`,
            )
        ) {
            return;
        }
        router.delete(route('admin.portfolios.destroy', item.id), {
            preserveScroll: true,
        });
    };

    return (
        <div className="grid gap-8 lg:grid-cols-12">
            {/* Upload / Edit Form */}
            <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft sm:p-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                                <Camera className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                                <h2 className="text-base font-extrabold tracking-tight text-slate-900">
                                    {editingItem
                                        ? 'Edit Dokumentasi Foto'
                                        : 'Upload Foto Hasil Perbaikan'}
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Langsung dari galeri HP atau laptop
                                </p>
                            </div>
                        </div>

                        {editingItem && (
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
                        {/* Live Image Preview + File Picker */}
                        <div>
                            <label
                                htmlFor="portfolio-image"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Foto Perangkat
                            </label>
                            <div className="mt-2">
                                {previewUrl ? (
                                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                                        <img
                                            src={previewUrl}
                                            alt="Preview foto perbaikan"
                                            className="h-full w-full object-cover"
                                        />
                                        <label
                                            htmlFor="portfolio-image"
                                            className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-slate-900"
                                        >
                                            <ImagePlus
                                                className="h-3.5 w-3.5"
                                                aria-hidden="true"
                                            />
                                            <span>Ganti Foto</span>
                                        </label>
                                    </div>
                                ) : (
                                    <label
                                        htmlFor="portfolio-image"
                                        className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-6 text-center transition hover:border-sky-400 hover:bg-sky-50/40"
                                    >
                                        <ImagePlus
                                            className="h-8 w-8 text-sky-600"
                                            aria-hidden="true"
                                        />
                                        <span className="mt-2 text-sm font-bold text-slate-700">
                                            Pilih Foto dari Galeri / File
                                        </span>
                                        <span className="mt-1 text-xs text-slate-500">
                                            JPG, PNG, atau WebP (maks. 5 MB)
                                        </span>
                                    </label>
                                )}

                                <input
                                    ref={fileInputRef}
                                    id="portfolio-image"
                                    name="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="sr-only"
                                />
                            </div>
                            {errors.image && (
                                <p className="mt-1.5 text-xs font-semibold text-red-600">
                                    {errors.image}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="device-name"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Nama Perangkat{' '}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="device-name"
                                name="device_name"
                                type="text"
                                required
                                value={data.device_name}
                                onChange={(e) =>
                                    setData('device_name', e.target.value)
                                }
                                placeholder="Contoh: iPhone 13 Pro — Ganti LCD"
                                className="mt-1.5 block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                            />
                            {errors.device_name && (
                                <p className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.device_name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="portfolio-category"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Kategori{' '}
                                <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="portfolio-category"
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
                                htmlFor="issue-summary"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Ringkasan Kerusakan{' '}
                                <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="issue-summary"
                                name="issue_summary"
                                type="text"
                                required
                                value={data.issue_summary}
                                onChange={(e) =>
                                    setData('issue_summary', e.target.value)
                                }
                                placeholder="Contoh: Layar pecah & touchscreen tidak merespons"
                                className="mt-1.5 block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                            />
                            {errors.issue_summary && (
                                <p className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.issue_summary}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="technician-note"
                                className="block text-sm font-bold text-slate-800"
                            >
                                Catatan Perbaikan Teknisi{' '}
                                <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="technician-note"
                                name="technician_note"
                                rows={3}
                                required
                                value={data.technician_note}
                                onChange={(e) =>
                                    setData('technician_note', e.target.value)
                                }
                                placeholder="Detail pengecekan, tindakan perbaikan, dan hasil pengujian..."
                                className="mt-1.5 block w-full rounded-xl border-slate-300 text-sm shadow-xs focus:border-sky-500 focus:ring-sky-500"
                            />
                            {errors.technician_note && (
                                <p className="mt-1 text-xs font-semibold text-red-600">
                                    {errors.technician_note}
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
                                    : editingItem
                                      ? 'Simpan Perubahan Foto'
                                      : 'Simpan ke Galeri Foto'}
                            </span>
                        </motion.button>
                    </form>
                </div>
            </div>

            {/* Portfolio List */}
            <div className="lg:col-span-7">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                        Daftar Foto Galeri ({portfolios.length})
                    </h2>
                </div>

                {portfolios.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                        Belum ada foto di galeri. Upload foto pertama melalui
                        form di samping.
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {portfolios.map((item) => (
                            <article
                                key={item.id}
                                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs"
                            >
                                <div>
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                                        <img
                                            src={item.image_url}
                                            alt={item.device_name}
                                            className="h-full w-full object-cover"
                                        />
                                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 shadow-xs">
                                            {item.category}
                                        </span>
                                    </div>

                                    <div className="px-1.5 pt-3">
                                        <h3 className="line-clamp-1 text-sm font-bold text-slate-900">
                                            {item.device_name}
                                        </h3>
                                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                            {item.issue_summary}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-3 flex items-center gap-2 border-t border-slate-100 px-1.5 pt-3">
                                    <button
                                        type="button"
                                        onClick={() => startEdit(item)}
                                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
                                    >
                                        <Pencil
                                            className="h-3.5 w-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>Edit</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(item)}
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
