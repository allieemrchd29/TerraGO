import React from "react";
import { Link, usePage } from "@inertiajs/react";
import Avatar from "@/Components/Avatar";

// Menu bawah memakai gambar custom dari folder public/images/nav/
const NAV = [
    {
        label: "Beranda",
        image: "/images/nav/home.png",
        href: () => route("dashboard"),
        // Halaman kuis dianggap bagian dari Beranda (jalur belajar)
        active: () => route().current("dashboard") || route().current("quiz.*"),
    },
    {
        label: "Kebun Virtual",
        image: "/images/nav/garden.png",
        href: () => route("garden.index"),
        active: () => route().current("garden.*"),
    },
    {
        label: "Papan Peringkat",
        image: "/images/nav/leaderboard.png",
        href: () => route("leaderboard.index"),
        active: () => route().current("leaderboard.*"),
    },
    {
        label: "Profil",
        avatar: true, // tampil sebagai avatar pilihan user
        href: () => route("profile.show"),
        active: () => route().current("profile.*"),
    },
];

// Hanya muncul untuk akun admin
const ADMIN_ITEM = {
    label: "Admin",
    image: "/images/nav/admin.png",
    href: () => route("admin.content.index"),
    active: () => route().current("admin.*"),
};

export default function AuthenticatedLayout({
    user,
    header,
    children,
    hideNav = false, // true = sembunyikan menu bawah (mis. saat mengerjakan kuis)
    flush = false, // true = tanpa ruang kosong di bawah (untuk halaman berlatar penuh)
}) {
    const { auth } = usePage().props;
    const me = user ?? auth?.user;
    const items = me?.role === "admin" ? [...NAV, ADMIN_ITEM] : NAV;

    return (
        <div
            className={`min-h-screen bg-[#f3f6ea] ${hideNav || flush ? "" : "pb-28"}`}
        >
            {header && (
                <header className="border-b border-[#d6e2bd] bg-[#f4f8ea] shadow-sm">
                    <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
                        <Link
                            href={route("dashboard")}
                            className="shrink-0"
                            aria-label="TerraGo"
                        >
                            <img
                                src="/images/logo-terrago.png"
                                alt="TerraGo"
                                className="h-9 w-auto sm:h-11"
                            />
                        </Link>
                        {/* judul halaman (h2) memakai hijau tua dari logo */}
                        <div className="min-w-0 flex-1 [&_h2]:text-[#3f5a2b]">
                            {header}
                        </div>
                    </div>
                </header>
            )}

            <main>{children}</main>

            {!hideNav && (
                <nav
                    className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3"
                    style={{
                        paddingBottom:
                            "calc(0.75rem + env(safe-area-inset-bottom))",
                    }}
                >
                    {/* pil melayang yang lebarnya hampir penuh */}
                    <div className="pointer-events-auto mx-auto flex max-w-xl items-center justify-around rounded-full border-2 border-[#d6e2bd] bg-[#f4f8ea]/95 px-2 py-1.5 shadow-[0_6px_20px_rgba(63,90,43,0.18)] backdrop-blur">
                        {items.map((item) => {
                            const active = item.active();

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href()}
                                    aria-label={item.label}
                                    title={item.label}
                                    className={`flex h-12 w-16 items-center justify-center rounded-full border-2 transition ${
                                        active
                                            ? "border-[#9bb56f] bg-[#e6efd1]"
                                            : "border-transparent hover:bg-[#e9f0d8]"
                                    }`}
                                >
                                    {item.avatar ? (
                                        <Avatar
                                            id={me?.avatar}
                                            name={me?.name}
                                            size={34}
                                        />
                                    ) : (
                                        <img
                                            src={item.image}
                                            alt={item.label}
                                            className="h-12 w-12 object-contain"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            )}
        </div>
    );
}
