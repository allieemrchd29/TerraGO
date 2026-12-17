import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import Icon from "@/Components/Icon";

// Menu panel admin
const NAV = [
    {
        label: "Ringkasan",
        routeName: "admin.dashboard",
        icon: "bar-chart",
        href: () => route("admin.dashboard"),
        active: () => route().current("admin.dashboard"),
    },
    {
        label: "Konten",
        routeName: "admin.content.index",
        icon: "books",
        href: () => route("admin.content.index"),
        active: () =>
            route().current("admin.content.*") ||
            route().current("admin.questions.*"),
    },
    {
        label: "Katalog Pohon",
        routeName: "admin.trees.index",
        icon: "deciduous-tree",
        href: () => route("admin.trees.index"),
        active: () => route().current("admin.trees.*"),
    },
];

function SidebarBody({ user, onNavigate }) {
    const items = NAV.filter((item) => route().has(item.routeName));

    return (
        <div className="flex h-full flex-col">
            {/* Logo & brand */}
            <div className="flex h-16 shrink-0 items-center gap-3 border-b border-emerald-100 px-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/20">
                    <Icon name="shield" size={24} />
                </div>
                <div className="min-w-0">
                    <p className="truncate text-base font-black tracking-tight text-slate-800">
                        Terra<span className="text-emerald-600">Go</span>
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-700/70">
                        Admin Panel
                    </p>
                </div>
            </div>

            {/* Daftar menu */}
            <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Menu Utama
                </p>

                {items.map((item) => {
                    const isActive = item.active();

                    return (
                        <Link
                            key={item.label}
                            href={item.href()}
                            onClick={onNavigate}
                            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                                isActive
                                    ? "border border-emerald-200 bg-emerald-50 text-emerald-800 shadow-sm"
                                    : "border border-transparent text-slate-600 hover:bg-emerald-50/60 hover:text-emerald-700"
                            }`}
                        >
                            <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                                    isActive
                                        ? "bg-white shadow-sm ring-1 ring-emerald-200"
                                        : "bg-slate-100/80"
                                }`}
                            >
                                <Icon name={item.icon} size={18} />
                            </span>
                            <span className="truncate">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* Footer info akun admin + tombol keluar */}
            <div className="shrink-0 border-t border-emerald-100 p-3">
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/50 px-3 py-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-sm font-black text-white shadow-sm">
                        {(user?.name?.[0] || "A").toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-slate-800">
                            {user?.name || "Admin"}
                        </p>
                        <p className="text-[10px] font-semibold text-emerald-600">
                            Mode Monitoring
                        </p>
                    </div>
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        title="Keluar"
                        aria-label="Keluar"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                    >
                        <Icon name="ui:log-out" size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function AdminLayout({ title, children }) {
    const { auth } = usePage().props;
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#f5f9f2] text-slate-800">
            {/* Sidebar desktop */}
            <aside className="hidden w-64 shrink-0 border-r border-emerald-100 bg-white lg:sticky lg:top-0 lg:block lg:h-screen">
                <SidebarBody user={auth?.user} />
            </aside>

            {/* Drawer sidebar mobile */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <div
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="relative z-10 flex w-64 max-w-[80vw] flex-col border-r border-emerald-100 bg-white shadow-2xl">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Tutup menu"
                            className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-emerald-50 hover:text-emerald-700"
                        >
                            <Icon name="ui:x" size={18} />
                        </button>
                        <SidebarBody
                            user={auth?.user}
                            onNavigate={() => setMobileOpen(false)}
                        />
                    </aside>
                </div>
            )}

            {/* Area konten utama */}
            <div className="flex min-w-0 flex-1 flex-col">
                {/* Top bar */}
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-emerald-100 bg-white/90 px-4 backdrop-blur sm:px-6">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Buka menu"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-700 hover:bg-emerald-50 lg:hidden"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>

                        <h1 className="truncate text-lg font-black tracking-tight text-emerald-800 sm:text-xl">
                            {title || "Panel Admin"}
                        </h1>

                        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 sm:inline-flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Sistem Aktif
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            title="Keluar"
                            aria-label="Keluar"
                            className="flex items-center gap-2 rounded-xl border-2 border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-500 transition hover:bg-red-50"
                        >
                            <Icon name="ui:log-out" size={16} />
                            <span className="hidden sm:inline">Keluar</span>
                        </Link>
                    </div>
                </header>

                {/* Isi halaman */}
                <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
