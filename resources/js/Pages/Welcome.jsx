import React from "react";
import { Head, Link } from "@inertiajs/react";
import Icon from "@/Components/Icon";

const STEPS = [
    {
        icon: "books",
        title: "Belajar lewat kuis",
        desc: "Selesaikan unit demi unit di peta petualangan. Jawaban yang salah diulang di akhir, seperti Duolingo.",
    },
    {
        icon: "coin",
        title: "Kumpulkan koin",
        desc: "Setiap unit yang tuntas memberimu Terra Coins dan XP.",
    },
    {
        icon: "deciduous-tree",
        title: "Tanam pohon virtual",
        desc: "Tukar koin dengan bibit, lalu rawat sampai dewasa dengan menyiramnya tiap hari.",
    },
    {
        icon: "trophy",
        title: "Naik peringkat",
        desc: "Bandingkan estimasi serapan karbon pohonmu dengan pemain lain.",
    },
];

// Lima bagian materi, sama dengan peta di dalam game
const TOPICS = [
    {
        badge: "Bagian 1",
        title: "Dasar Keberlanjutan & Iklim",
        desc: "Efek rumah kaca, gas rumah kaca, jejak karbon, dan pemanasan global.",
        gradient: "from-rose-500 to-orange-500",
        icon: "factory",
    },
    {
        badge: "Bagian 2",
        title: "Serapan Karbon & Hutan",
        desc: "Peran pohon, hutan, dan mangrove, serta cara merawatnya.",
        gradient: "from-emerald-500 to-teal-500",
        icon: "deciduous-tree",
    },
    {
        badge: "Bagian 3",
        title: "Lapisan Ozon & Energi",
        desc: "Lapisan ozon, pendingin ramah iklim, dan energi bersih.",
        gradient: "from-sky-500 to-blue-600",
        icon: "high-voltage",
    },
    {
        badge: "Bagian 4",
        title: "Gaya Hidup Berkelanjutan",
        desc: "Sampah, ekonomi sirkular, pangan, transportasi, dan konsumsi.",
        gradient: "from-amber-500 to-orange-400",
        icon: "recycling-symbol",
    },
    {
        badge: "Bagian 5",
        title: "Kebijakan Global & Pendidikan",
        desc: "SDGs, Perjanjian Paris, net zero, dan menilai klaim hijau secara kritis.",
        gradient: "from-purple-500 to-indigo-500",
        icon: "world-map",
    },
    {
        badge: "Dan Lainnya",
        title: "Topik Baru & Tantangan Lanjutan",
        desc: "Beragam materi seputar energi laut, konservasi, dan aksi lingkungan yang terus diperbarui.",
        gradient: "from-teal-500 to-cyan-600",
        icon: "seedling",
    },
];

const BTN_PRIMARY =
    "inline-block rounded-full bg-gradient-to-b from-lime-400 to-emerald-500 px-8 py-3 text-sm font-black uppercase tracking-wider text-white shadow-[0_5px_0_0_#047857] transition active:translate-y-[3px] active:shadow-[0_2px_0_0_#047857]";

export default function Welcome({ auth, canLogin, canRegister }) {
    const loggedIn = !!auth?.user;

    return (
        <>
            <Head title="Selamat Datang" />

            <div className="min-h-screen bg-[#f3f6ea] text-slate-800">
                {/* HERO: pemandangan ilustrasi dengan maskot di pojok kiri bawah (bagian dari gambar) */}
                <section
                    className="relative min-h-[620px] overflow-hidden lg:h-[min(56.25vw,860px)] lg:min-h-[640px]"
                    style={{
                        backgroundImage: "url(/images/terrago-scene.jpg)",
                        backgroundSize: "cover",
                        backgroundPosition: "30% 60%",
                    }}
                >
                    {/* pelembut di atas gambar supaya tulisan tetap terbaca di HP */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-white/55 to-transparent lg:hidden"></div>

                    {/* Bar atas */}
                    <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                        <nav className="ml-auto flex items-center gap-4 text-sm font-bold">
                            {loggedIn ? (
                                <Link
                                    href={route("dashboard")}
                                    className="rounded-full bg-white/80 px-4 py-2 text-[#2f5a1d] shadow hover:bg-white"
                                >
                                    Lanjut Belajar
                                </Link>
                            ) : (
                                <>
                                    {canLogin && (
                                        <Link
                                            href={route("login")}
                                            className="text-[#2f5a1d] hover:underline"
                                        >
                                            Masuk
                                        </Link>
                                    )}
                                    {canRegister && (
                                        <Link
                                            href={route("register")}
                                            className="rounded-full bg-white/80 px-4 py-2 text-[#2f5a1d] shadow hover:bg-white"
                                        >
                                            Daftar
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </header>

                    {/* Isi hero: teks di kiri atas, di atas langit */}
                    <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-44 pt-8 text-center lg:pt-14">
                        <div className="flex max-w-2xl flex-col items-center">
                            <img
                                src="/images/logo-terrago.png"
                                alt=""
                                aria-hidden="true"
                                className="hidden h-24 w-auto lg:block"
                            />
                            <p className="mt-1 text-sm font-bold tracking-wide text-[#4d7a2a] lg:mt-2">
                                Learn · Play · Greener Tomorrow
                            </p>

                            <h1 className="mt-4 text-4xl font-black leading-tight text-[#2f5a1d] sm:text-5xl">
                                Petualangan hijaumu
                                <br />
                                <span className="text-[#6bb72b]">
                                    dimulai di sini.
                                </span>
                            </h1>
                            <p className="mt-4 max-w-md text-base font-medium text-[#3f6a2c]">
                                Belajar tentang bumi, selesaikan tantangan seru,
                                dan tumbuhkan kebun virtualmu sendiri.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-4">
                                {loggedIn ? (
                                    <Link
                                        href={route("dashboard")}
                                        className={BTN_PRIMARY}
                                    >
                                        Lanjut Belajar
                                    </Link>
                                ) : (
                                    <>
                                        {canRegister && (
                                            <Link
                                                href={route("register")}
                                                className={BTN_PRIMARY}
                                            >
                                                Mulai Sekarang
                                            </Link>
                                        )}
                                        {canLogin && (
                                            <Link
                                                href={route("login")}
                                                className="inline-block rounded-full border-2 border-[#3f6b21]/40 bg-white/60 px-8 py-3 text-sm font-black uppercase tracking-wider text-[#2f5a1d] transition hover:bg-white/90"
                                            >
                                                Saya sudah punya akun
                                            </Link>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* CARA BERMAIN */}
                <section className="mx-auto max-w-5xl px-6 py-16">
                    <h2 className="text-center text-2xl font-black text-slate-800">
                        Cara bermain
                    </h2>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {STEPS.map((s, i) => (
                            <div
                                key={s.title}
                                className="relative rounded-2xl border-2 border-[#d6e2bd] bg-white p-5 shadow-sm"
                            >
                                <span className="absolute -top-3 left-4 rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-black text-white">
                                    {i + 1}
                                </span>
                                <Icon name={s.icon} size={44} />
                                <h3 className="mt-3 font-extrabold text-slate-800">
                                    {s.title}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    {s.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* MATERI */}
                <section className="mx-auto max-w-5xl px-6 pb-16">
                    <h2 className="text-center text-2xl font-black text-slate-800">
                        Yang akan kamu pelajari
                    </h2>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {TOPICS.map((t) => (
                            <div
                                key={t.title}
                                className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${t.gradient} border-b-4 border-black/20 p-5 text-white shadow-lg`}
                            >
                                <Icon
                                    name={t.icon}
                                    size={76}
                                    className="absolute -bottom-2 right-3 opacity-30"
                                />
                                <span className="text-[11px] font-black uppercase tracking-widest opacity-90">
                                    {t.badge}
                                </span>
                                <h3 className="relative mt-1 text-lg font-black leading-tight">
                                    {t.title}
                                </h3>
                                <p className="relative mt-2 text-xs opacity-90">
                                    {t.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* AJAKAN AKHIR */}
                {!loggedIn && canRegister && (
                    <section className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-14 text-center text-white">
                        <h2 className="text-2xl font-black">
                            Siap menanam pohon pertamamu?
                        </h2>
                        <p className="mt-2 text-sm opacity-90">
                            Gratis, tinggal daftar dan mulai belajar.
                        </p>
                        <Link
                            href={route("register")}
                            className={`${BTN_PRIMARY} mt-6`}
                        >
                            Daftar Sekarang
                        </Link>
                    </section>
                )}

                <footer className="py-6 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} TerraGo
                </footer>
            </div>
        </>
    );
}
