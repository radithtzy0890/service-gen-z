import { Link, usePage } from '@inertiajs/react';
import { ExternalLink, LogOut, Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import BrandLogo from '@/Components/BrandLogo';
import Dropdown from '@/Components/Dropdown';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
            <nav className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex items-center gap-6">
                            <Link href="/" className="shrink-0">
                                <BrandLogo />
                            </Link>

                            <div className="hidden items-center gap-2 sm:flex">
                                <Link
                                    href={route('dashboard')}
                                    className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                                        route().current('dashboard')
                                            ? 'bg-sky-50 text-sky-700 border border-sky-200/80'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                >
                                    Dashboard Admin
                                </Link>
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-sky-700"
                                >
                                    <span>Lihat Website</span>
                                    <ExternalLink
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-slate-900"
                                    >
                                        <User
                                            className="h-4 w-4 text-sky-600"
                                            aria-hidden="true"
                                        />
                                        <span>{user.name}</span>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>
                                        Profil Akun
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                    >
                                        Keluar (Logout)
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>

                        <div className="flex items-center sm:hidden">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (prev) => !prev,
                                    )
                                }
                                aria-label="Buka menu admin"
                                aria-expanded={showingNavigationDropdown}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
                            >
                                {showingNavigationDropdown ? (
                                    <X className="h-5 w-5" aria-hidden="true" />
                                ) : (
                                    <Menu
                                        className="h-5 w-5"
                                        aria-hidden="true"
                                    />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {showingNavigationDropdown && (
                    <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 sm:hidden">
                        <div className="space-y-1.5">
                            <Link
                                href={route('dashboard')}
                                className="block rounded-xl bg-sky-50 px-3.5 py-2.5 text-sm font-semibold text-sky-700"
                            >
                                Dashboard Admin
                            </Link>
                            <Link
                                href="/"
                                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                            >
                                <span>Lihat Website Publik</span>
                                <ExternalLink
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>

                        <div className="mt-3 border-t border-slate-100 pt-3">
                            <div className="px-3.5 pb-2">
                                <div className="text-sm font-bold text-slate-900">
                                    {user.name}
                                </div>
                                <div className="text-xs text-slate-500">
                                    {user.email}
                                </div>
                            </div>
                            <Link
                                href={route('profile.edit')}
                                className="block rounded-xl px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Profil Akun
                            </Link>
                            <Link
                                method="post"
                                href={route('logout')}
                                as="button"
                                className="mt-1 flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                            >
                                <LogOut
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                                <span>Keluar</span>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {header && (
                <header className="border-b border-slate-200/70 bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}
