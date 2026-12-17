import React, { useEffect, useMemo, useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import { MascotSay } from "@/Components/Mascot";
import { TIPS } from "@/lib/mascotTips";

// Ubah ke true saat testing supaya semua unit bisa diklik
const DEV_UNLOCK_ALL = false;

/* ---------------------------------------------------------------
   UKURAN JALUR
   Jalur dirancang selebar 320 lalu otomatis melebar mengikuti layar
   (maksimal 560px). Posisi node dihitung dalam persen.
---------------------------------------------------------------- */
const PATH_W = 320;
const ROW_H = 170; // jarak vertikal antar unit
const NODE = 80; // diameter bulatan
const TOP_PAD = 80; // ruang di atas unit pertama (untuk bubble MULAI)
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56]; // zigzag kiri-kanan

const nodeX = (i) => PATH_W / 2 + OFFSETS[i % OFFSETS.length];
const nodeY = (i) => TOP_PAD + i * ROW_H;
const pathHeight = (n) => TOP_PAD + (n - 1) * ROW_H + NODE / 2 + 64;

// Ikon tiap unit (urut sesuai nomor unit 1-25)
const UNIT_ICONS = [
    "globe-showing-asia-australia",
    "sun-behind-cloud",
    "dashing-away",
    "footprints",
    "thermometer",
    "counterclockwise-arrows-button",
    "seedling",
    "deciduous-tree",
    "water-wave",
    "potted-plant",
    "shield",
    "handshake",
    "snowflake",
    "high-voltage",
    "light-bulb",
    "recycling-symbol",
    "package",
    "fork-and-knife-with-plate",
    "bicycle",
    "shopping-cart",
    "bullseye",
    "world-map",
    "graduation-cap",
    "balance-scale",
    "magnifying-glass-tilted-left",
];

/* ---------------------------------------------------------------
   WALLPAPER PER SECTION
   Tiap section punya gradien, pola latar berulang, dan siluet di
   bagian bawah. Semuanya SVG yang dibuat lewat kode, tanpa file gambar.
---------------------------------------------------------------- */
const GROUND_H = 140;
const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const wrap = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

const dots = (list, fill, o) =>
    `<g fill="${fill}" opacity="${o}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
const leaf = (x, y, r, fill, o) =>
    `<path d="M0 0C16-12 36-4 36 18C16 22 2 14 0 0Z" fill="${fill}" opacity="${o}" transform="translate(${x} ${y}) rotate(${r})"/>`;
const cloud = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".8"><ellipse cx="30" cy="22" rx="30" ry="13"/><circle cx="22" cy="14" r="13"/><circle cx="44" cy="12" r="15"/></g>`;
const spark = (x, y, s, o) =>
    `<path d="M0-10Q1.5-1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5-10 0Q-1.5-1.5 0-10Z" fill="#fff" opacity="${o}" transform="translate(${x} ${y}) scale(${s})"/>`;

const makeBg = ({ gradient, motif, ground }) => ({
    backgroundImage: `${svgUrl(ground)}, ${svgUrl(motif)}, ${gradient}`,
    backgroundRepeat: "repeat-x, repeat, no-repeat",
    backgroundPosition: "bottom, top left, 0 0",
    backgroundSize: `auto ${GROUND_H}px, auto, 100% 100%`,
});

const WALLPAPERS = [
    // 1. Kabut industri
    makeBg({
        gradient: "linear-gradient(180deg,#fff3ed 0%,#fcd5c4 55%,#f7b79c 100%)",
        motif: wrap(
            280,
            340,
            dots(
                [
                    [48, 70, 24],
                    [74, 58, 17],
                    [28, 82, 15],
                    [210, 200, 26],
                    [238, 188, 17],
                    [184, 212, 15],
                ],
                "#fff",
                0.5,
            ) +
                dots(
                    [
                        [150, 40, 6],
                        [110, 280, 7],
                        [250, 90, 5],
                        [40, 230, 5],
                    ],
                    "#9a3412",
                    0.08,
                ),
        ),
        ground: wrap(
            400,
            GROUND_H,
            `<g fill="#7c2d12" opacity=".22"><rect x="20" y="70" width="60" height="70"/><rect x="34" y="40" width="10" height="30"/><rect x="56" y="48" width="10" height="22"/><rect x="110" y="92" width="80" height="48"/><rect x="128" y="62" width="12" height="30"/><rect x="220" y="60" width="70" height="80"/><rect x="236" y="30" width="11" height="30"/><rect x="262" y="40" width="11" height="20"/><rect x="320" y="96" width="60" height="44"/><rect x="338" y="72" width="10" height="24"/></g>` +
                dots(
                    [
                        [39, 30, 9],
                        [51, 20, 7],
                        [242, 20, 9],
                        [254, 10, 7],
                        [133, 52, 7],
                        [343, 62, 7],
                    ],
                    "#fff",
                    0.6,
                ),
        ),
    }),
    // 2. Hutan
    makeBg({
        gradient: "linear-gradient(180deg,#f0fdf4 0%,#bbf7d0 55%,#86efac 100%)",
        motif: wrap(
            280,
            340,
            leaf(40, 60, -20, "#15803d", 0.14) +
                leaf(190, 40, 35, "#16a34a", 0.12) +
                leaf(120, 170, 10, "#15803d", 0.12) +
                leaf(230, 250, -40, "#16a34a", 0.14) +
                leaf(50, 280, 25, "#15803d", 0.12) +
                dots(
                    [
                        [90, 110, 3],
                        [220, 140, 2.5],
                        [150, 300, 3],
                    ],
                    "#fff",
                    0.55,
                ),
        ),
        ground: wrap(
            400,
            GROUND_H,
            `<g fill="#166534" opacity=".3"><rect x="38" y="112" width="6" height="28"/><path d="M41 42L68 114H14Z"/><rect x="116" y="104" width="7" height="36"/><circle cx="119" cy="92" r="26"/><rect x="196" y="112" width="6" height="28"/><path d="M199 52L224 114H174Z"/><rect x="276" y="100" width="7" height="40"/><circle cx="279" cy="86" r="30"/><rect x="352" y="116" width="6" height="24"/><path d="M355 62L378 118H332Z"/></g>`,
        ),
    }),
    // 3. Langit dan energi angin
    makeBg({
        gradient: "linear-gradient(180deg,#f0f9ff 0%,#bae6fd 55%,#7dd3fc 100%)",
        motif: wrap(
            280,
            340,
            cloud(20, 50, 1.1) +
                cloud(170, 170, 0.9) +
                cloud(60, 270, 0.8) +
                cloud(200, 300, 0.7),
        ),
        ground: wrap(
            400,
            GROUND_H,
            `<path d="M0 140Q100 100 200 126Q300 136 400 140Z" fill="#0ea5e9" opacity=".22"/><g stroke="#0369a1" opacity=".32" stroke-linecap="round" fill="none"><path d="M98 140L101 60" stroke-width="4"/><path d="M101 60L101 14" stroke-width="3"/><path d="M101 60L141 82" stroke-width="3"/><path d="M101 60L61 82" stroke-width="3"/><path d="M290 140L292 88" stroke-width="3"/><path d="M292 88L292 56" stroke-width="2.5"/><path d="M292 88L320 104" stroke-width="2.5"/><path d="M292 88L264 104" stroke-width="2.5"/></g><g fill="#0369a1" opacity=".32"><circle cx="101" cy="60" r="4"/><circle cx="292" cy="88" r="3.4"/></g>`,
        ),
    }),
    // 4. Kota ramah lingkungan
    makeBg({
        gradient: "linear-gradient(180deg,#fffbeb 0%,#fde68a 55%,#fcd34d 100%)",
        motif: wrap(
            280,
            340,
            dots(
                [
                    [60, 70, 26],
                    [190, 200, 20],
                    [110, 300, 14],
                ],
                "#f59e0b",
                0.08,
            ) +
                dots(
                    [
                        [150, 50, 4],
                        [240, 120, 3],
                        [30, 220, 3.5],
                    ],
                    "#fff",
                    0.6,
                ),
        ),
        ground: wrap(
            400,
            GROUND_H,
            `<g fill="#b45309" opacity=".24"><rect x="30" y="96" width="46" height="44"/><path d="M24 98L53 70L82 98Z"/><rect x="110" y="106" width="36" height="34"/><path d="M105 108L128 86L151 108Z"/><rect x="206" y="92" width="50" height="48"/><path d="M200 94L231 64L262 94Z"/><rect x="300" y="104" width="38" height="36"/><path d="M295 106L319 84L343 106Z"/><rect x="360" y="112" width="6" height="28"/><circle cx="363" cy="104" r="16"/></g><g fill="#fff" opacity=".5"><path d="M34 86L60 78L66 84L40 92Z"/><path d="M212 82L240 72L246 78L218 88Z"/></g>`,
        ),
    }),
    // 5. Senja berbintang
    makeBg({
        gradient: "linear-gradient(180deg,#faf5ff 0%,#ddd6fe 55%,#f5b8e0 100%)",
        motif: wrap(
            280,
            340,
            spark(50, 60, 1, 0.7) +
                spark(200, 120, 0.7, 0.6) +
                spark(120, 230, 1.1, 0.7) +
                spark(240, 290, 0.6, 0.6) +
                dots(
                    [
                        [90, 150, 2],
                        [230, 40, 2.2],
                        [30, 290, 2],
                        [170, 320, 1.8],
                    ],
                    "#fff",
                    0.7,
                ),
        ),
        ground: wrap(
            400,
            GROUND_H,
            `<path d="M0 140V112Q100 84 200 110Q300 132 400 112V140Z" fill="#6d28d9" opacity=".22"/><path d="M0 140V126Q120 104 220 124Q320 140 400 126V140Z" fill="#7c3aed" opacity=".2"/>`,
        ),
    }),
];

/* ---------------------------------------------------------------
   TEMA SECTION
   Isi section (judul, deskripsi, unit) datang dari database dan diatur admin.
   Di sini hanya tampilannya: warna banner, warna node, dan wallpaper.
   Kunci tema harus sama dengan daftar THEMES di app/Http/Controllers/Admin/ContentController.php
---------------------------------------------------------------- */
const THEMES = {
    smog: {
        banner: "from-rose-500 to-orange-500",
        node: "bg-rose-400 border-rose-600",
        ring: "ring-rose-300/70",
        wallpaper: WALLPAPERS[0],
    },
    forest: {
        banner: "from-emerald-500 to-teal-500",
        node: "bg-emerald-400 border-emerald-600",
        ring: "ring-emerald-300/70",
        wallpaper: WALLPAPERS[1],
    },
    sky: {
        banner: "from-sky-500 to-blue-600",
        node: "bg-sky-400 border-sky-600",
        ring: "ring-sky-300/70",
        wallpaper: WALLPAPERS[2],
    },
    town: {
        banner: "from-amber-500 to-orange-400",
        node: "bg-amber-400 border-amber-600",
        ring: "ring-amber-300/70",
        wallpaper: WALLPAPERS[3],
    },
    dusk: {
        banner: "from-purple-500 to-indigo-500",
        node: "bg-purple-400 border-purple-600",
        ring: "ring-purple-300/70",
        wallpaper: WALLPAPERS[4],
    },
};

/* ---------------------------------------------------------------
   WALLPAPER DARI ADMIN
   Kalau admin mengunggah gambar untuk sebuah section, gambar itu menggantikan wallpaper tema bawaan.
---------------------------------------------------------------- */
const imageWallpaper = (url) => ({
    backgroundImage: `url("${url}")`,
    backgroundSize: "cover",
    backgroundPosition: "center top",
    backgroundRepeat: "no-repeat",
});

/* ---------------------------------------------------------------
   GARIS JALUR ANTAR UNIT
   kuning = sudah dilewati, titik-titik abu-abu = belum
---------------------------------------------------------------- */
function Trail({ units, completed, light = false }) {
    const h = pathHeight(units.length);

    return (
        <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={
                light
                    ? { filter: "drop-shadow(0 1px 2px rgba(0,0,0,.45))" }
                    : undefined
            }
            viewBox={`0 0 ${PATH_W} ${h}`}
            preserveAspectRatio="none"
        >
            {units.slice(0, -1).map((u, i) => {
                const x0 = nodeX(i);
                const y0 = nodeY(i);
                const x1 = nodeX(i + 1);
                const y1 = nodeY(i + 1);
                const done = completed.has(u.id);

                return (
                    <path
                        key={u.id ?? i}
                        d={`M ${x0} ${y0} C ${x0} ${y0 + ROW_H / 2}, ${x1} ${y1 - ROW_H / 2}, ${x1} ${y1}`}
                        fill="none"
                        stroke={
                            done ? "#fbbf24" : light ? "#ffffff" : "#94a3b8"
                        }
                        strokeOpacity={done ? 1 : light ? 0.95 : 0.7}
                        strokeWidth={done ? 8 : 6}
                        strokeLinecap="round"
                        strokeDasharray={done ? undefined : "1 14"}
                        vectorEffect="non-scaling-stroke"
                    />
                );
            })}
        </svg>
    );
}

/* ---------------------------------------------------------------
   MASKOT DI BERANDA
   Menyapa, menyebut unit berikutnya, lalu bergantian memberi tips. Gelembung hilang sendiri setelah
   beberapa detik; ketuk maskot untuk kalimat berikutnya.
---------------------------------------------------------------- */
function HomeMascot({ nextTitle, doneCount, total }) {
    const lines = useMemo(() => {
        const first =
            doneCount === 0
                ? {
                      expr: "letsgogreen",
                      text: "Hai, Penjelajah! Yuk mulai petualangan belajar kita.",
                  }
                : total > 0 && doneCount >= total
                  ? {
                        expr: "wink",
                        text: "Hebat! Semua unit sudah kamu selesaikan.",
                    }
                  : {
                        expr: "youcandoit",
                        text: nextTitle
                            ? `Lanjut ke "${nextTitle}"? Kamu pasti bisa!`
                            : "Ayo lanjutkan petualanganmu!",
                    };

        return [first, ...TIPS.map((text) => ({ expr: "happy", text }))];
    }, [nextTitle, doneCount, total]);

    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(true);

    useEffect(() => {
        if (!open) return;
        const timer = setTimeout(() => setOpen(false), 9000);
        return () => clearTimeout(timer);
    }, [open, index]);

    const line = lines[index % lines.length];

    return (
        <div
            className="pointer-events-none fixed left-2 z-40"
            style={{ bottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
        >
            <MascotSay
                expression={line.expr}
                size={84}
                onMascotClick={() => {
                    setIndex((n) => (open ? n + 1 : n));
                    setOpen(true);
                }}
            >
                {open ? line.text : null}
            </MascotSay>
        </div>
    );
}

export default function Dashboard({
    auth,
    sections: serverSections = [],
    stats,
    completedUnitIds = [],
}) {
    // Gabungkan data section dari server dengan tampilannya (warna banner dan wallpaper)
    const sections = serverSections
        .filter((s) => (s.units?.length ?? 0) > 0)
        .map((s) => {
            const theme = THEMES[s.theme] ?? THEMES.forest;

            return {
                ...s,
                ...theme,
                // gambar unggahan admin (kalau ada) menggantikan wallpaper tema
                hasImage: !!s.wallpaper_url,
                wallpaper: s.wallpaper_url
                    ? imageWallpaper(s.wallpaper_url)
                    : theme.wallpaper,
                units: s.units.map((u) => ({
                    ...u,
                    orderNum: Number(u.order) || 0,
                })),
            };
        });

    // Unit aktif = unit pertama (urut dari section 1) yang belum selesai
    const completed = new Set(completedUnitIds);
    const currentId = sections
        .flatMap((s) => s.units)
        .find((u) => !completed.has(u.id))?.id;

    const allUnits = sections.flatMap((s) => s.units);
    const nextTitle = allUnits.find((u) => u.id === currentId)?.title;
    const doneCount = allUnits.filter((u) => completed.has(u.id)).length;

    // Akun admin hanya memantau: peta tampil seperti milik pemain, tapi unit tidak bisa dibuka
    const isAdmin = auth?.user?.role === "admin";

    const statusOf = (u) => {
        if (isAdmin) return "open";
        if (completed.has(u.id)) return "completed";
        if (u.id === currentId) return "current";
        return DEV_UNLOCK_ALL ? "open" : "locked";
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            flush
            header={
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-extrabold leading-tight text-emerald-800">
                        Peta Petualangan
                    </h2>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-3 py-1.5 text-sm font-bold shadow-sm">
                            <span className="flex items-center gap-1 text-amber-600">
                                <img
                                    src="/images/stats/coin.png"
                                    alt="Terra Coins"
                                    className="h-12 w-12 object-contain sm:h-6 sm:w-6"
                                />
                                {stats.coins}
                            </span>
                            <span className="flex items-center gap-1 text-violet-600">
                                <img
                                    src="/images/stats/xp.png"
                                    alt="Experience Points"
                                    className="h-12 w-12 object-contain sm:h-6 sm:w-6"
                                />
                                {stats?.xp || 0}
                                <span className="text-xs font-semibold">
                                    XP
                                </span>
                            </span>
                            <span className="flex items-center gap-1 text-teal-600">
                                <img
                                    src="/images/stats/co2.png"
                                    alt="Active Carbon"
                                    className="h-12 w-12 object-contain sm:h-6 sm:w-6"
                                />
                                {stats?.activeCarbon || 0} kg
                            </span>
                        </div>

                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            title="Keluar"
                            aria-label="Keluar"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-red-200 bg-white text-red-500 transition hover:bg-red-50"
                        >
                            <Icon name="ui:log-out" size={20} />
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Peta Kuis TerraGo" />

            {sections.length === 0 && (
                <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-amber-300 bg-amber-100 p-4 text-center text-sm font-bold text-amber-800">
                    Belum ada unit yang ditampilkan. Admin dapat menambahkannya
                    di Panel Admin, atau jalankan{" "}
                    <code>php artisan db:seed --class=SectionSeeder</code> di
                    terminal.
                </div>
            )}

            {isAdmin && (
                <div className="relative z-30 mx-auto max-w-3xl px-4 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800 shadow">
                        <span>
                            <b>Mode pratinjau admin.</b> Ini tampilan peta
                            seperti yang dilihat pemain. Unit tidak bisa dibuka
                            karena akun admin hanya untuk memantau.
                        </span>
                        <Link
                            href={route("admin.content.index")}
                            className="shrink-0 rounded-full bg-amber-200 px-3 py-1 text-xs font-bold hover:bg-amber-300"
                        >
                            Kembali ke panel admin
                        </Link>
                    </div>
                </div>
            )}

            {sections.map((sec, secIdx) => {
                const done = sec.units.filter((u) =>
                    completed.has(u.id),
                ).length;

                return (
                    <section
                        key={secIdx}
                        className="relative"
                        style={sec.wallpaper}
                    >
                        <div className="mx-auto max-w-4xl px-4 pb-36 pt-6">
                            {/* Banner section: lebar mengikuti layar, menempel di atas saat scroll */}
                            <div
                                className={`sticky top-0 z-20 rounded-2xl border-b-4 border-black/20 bg-gradient-to-r ${sec.banner} p-4 text-white shadow-lg sm:p-5`}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <span className="text-[11px] font-black uppercase tracking-widest opacity-90">
                                            Bagian {secIdx + 1}
                                        </span>
                                        <h3 className="text-base font-black leading-tight sm:text-xl">
                                            {sec.title}
                                        </h3>
                                        <p className="mt-1 text-xs opacity-90 sm:text-sm">
                                            {sec.description}
                                        </p>
                                    </div>
                                    <span className="shrink-0 rounded-full bg-black/20 px-3 py-1 text-xs font-bold">
                                        {done}/{sec.units.length} unit
                                    </span>
                                </div>
                            </div>

                            {/* Jalur unit */}
                            {sec.units.length > 0 && (
                                <div
                                    className="relative mx-auto my-6 w-full max-w-[560px]"
                                    style={{
                                        height: pathHeight(sec.units.length),
                                    }}
                                >
                                    <Trail
                                        units={sec.units}
                                        completed={completed}
                                        light={sec.hasImage}
                                    />

                                    {sec.units.map((unit, unitIdx) => {
                                        const status = statusOf(unit);
                                        const clickable =
                                            status !== "locked" && !isAdmin;
                                        const iconName =
                                            unit.icon ||
                                            UNIT_ICONS[unit.orderNum - 1] ||
                                            "seedling";

                                        const color = {
                                            completed:
                                                "bg-amber-400 border-amber-600",
                                            current: sec.node,
                                            open: sec.node,
                                            locked: "bg-gray-300 border-gray-400",
                                        }[status];

                                        const circle = (
                                            <div
                                                className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-8 transition-all duration-150 ${color} ${
                                                    clickable
                                                        ? "active:translate-y-1 active:border-b-4"
                                                        : ""
                                                } ${status === "current" ? `ring-8 ${sec.ring}` : ""}`}
                                            >
                                                <Icon
                                                    name={iconName}
                                                    size={46}
                                                    className={
                                                        status === "locked"
                                                            ? "opacity-50 grayscale"
                                                            : "drop-shadow"
                                                    }
                                                />
                                                {status === "completed" && (
                                                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-amber-600 shadow">
                                                        <Icon
                                                            name="ui:check"
                                                            size={16}
                                                        />
                                                    </span>
                                                )}
                                                {status === "locked" && (
                                                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-500 shadow">
                                                        <Icon
                                                            name="ui:lock"
                                                            size={14}
                                                        />
                                                    </span>
                                                )}
                                            </div>
                                        );

                                        return (
                                            <div
                                                key={unit.id || unitIdx}
                                                className="absolute z-10 flex flex-col items-center"
                                                style={{
                                                    left: `${(nodeX(unitIdx) / PATH_W) * 100}%`,
                                                    top:
                                                        nodeY(unitIdx) -
                                                        NODE / 2,
                                                    transform:
                                                        "translateX(-50%)",
                                                }}
                                            >
                                                {status === "current" &&
                                                    !isAdmin && (
                                                        <div className="absolute -top-10 left-0 right-0 flex justify-center">
                                                            <div className="animate-bounce rounded-xl border-2 border-gray-200 bg-white px-3 py-1 text-xs font-extrabold text-emerald-600 shadow">
                                                                MULAI
                                                            </div>
                                                        </div>
                                                    )}

                                                {clickable ? (
                                                    <Link
                                                        href={route(
                                                            "quiz.show",
                                                            unit.id,
                                                        )}
                                                    >
                                                        {circle}
                                                    </Link>
                                                ) : (
                                                    <div
                                                        className={
                                                            isAdmin
                                                                ? "cursor-default"
                                                                : "cursor-not-allowed"
                                                        }
                                                    >
                                                        {circle}
                                                    </div>
                                                )}

                                                <span className="mt-2 max-w-[190px] truncate rounded-full border border-gray-100 bg-white px-3 py-1 text-[11px] font-bold text-gray-700 shadow-sm">
                                                    {unit.title}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </section>
                );
            })}

            {/* Maskot */}
            {!isAdmin && sections.length > 0 && (
                <HomeMascot
                    nextTitle={nextTitle}
                    doneCount={doneCount}
                    total={allUnits.length}
                />
            )}
        </AuthenticatedLayout>
    );
}
