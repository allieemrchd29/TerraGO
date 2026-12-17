import React, { useEffect, useRef, useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import Mascot from "@/Components/Mascot";

const STATUS = {
    growing: {
        label: "Tumbuh",
        badge: "bg-emerald-100 text-emerald-800",
        icon: "seedling",
        dot: "bg-lime-400",
    },
    mature: {
        label: "Dewasa",
        badge: "bg-emerald-600 text-white",
        icon: "deciduous-tree",
        dot: "bg-emerald-600",
    },
    wilted: {
        label: "Layu",
        badge: "bg-amber-100 text-amber-700",
        icon: "wilted-flower",
        dot: "bg-amber-400",
    },
    dead: {
        label: "Mati",
        badge: "bg-red-100 text-red-700",
        icon: "fallen-leaf",
        dot: "bg-gray-400",
    },
};

// Gambar per tahap; saat dewasa memakai gambar jenis pohonnya
const stageAsset = (tree, status) => {
    if (status === "dead") return "/assets/trees/dead-tree.png";
    if (status === "wilted") return "/assets/trees/wilted-tree.png";
    if (status === "mature")
        return tree.image_path || "/assets/trees/mature-tree.png";
    return "/assets/trees/sprout.png";
};

// Ikon cadangan yang berbeda-beda per jenis pohon (dipakai kalau gambar pohon belum ada)
const FALLBACK_ICONS = [
    "deciduous-tree",
    "palm-tree",
    "evergreen-tree",
    "cherry-blossom",
    "maple-leaf",
    "herb",
];

// Minimal jumlah kartu di katalog. Sisanya jadi kartu "Segera hadir" supaya kisi tidak terlihat kosong.
const MIN_SLOTS = 6;

/* Wallpaper pembibitan (tunas dan tanah), dibuat dari SVG lewat kode seperti di halaman lain */
const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const wrap = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const sproutShape = (x, y, s, o) =>
    `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M0 18V0" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/><path d="M0 4C-10 4 -14 -4 -12 -10C-4 -9 0 -3 0 4Z" fill="#16a34a"/><path d="M0 2C10 2 14 -6 12 -12C4 -11 0 -5 0 2Z" fill="#22c55e"/></g>`;

const NURSERY_MOTIF = wrap(
    280,
    340,
    sproutShape(40, 60, 1, 0.18) +
        sproutShape(190, 50, 0.8, 0.16) +
        sproutShape(110, 170, 1.1, 0.16) +
        sproutShape(230, 250, 0.9, 0.18) +
        sproutShape(50, 285, 0.8, 0.16) +
        `<g fill="#fff" opacity=".7"><circle cx="90" cy="110" r="3"/><circle cx="220" cy="140" r="2.5"/><circle cx="150" cy="300" r="3"/></g>`,
);
const NURSERY_GROUND = wrap(
    400,
    140,
    `<path d="M0 140V112Q100 100 200 110Q300 124 400 112V140Z" fill="#a16207" opacity=".22"/><path d="M0 140V124Q120 114 220 124Q320 134 400 124V140Z" fill="#854d0e" opacity=".22"/>` +
        sproutShape(50, 87, 1.5, 0.55) +
        sproutShape(130, 92, 1.2, 0.55) +
        sproutShape(215, 83, 1.7, 0.55) +
        sproutShape(300, 90, 1.3, 0.55) +
        sproutShape(365, 87, 1.5, 0.55),
);
const WALLPAPER = {
    backgroundImage: `${svgUrl(NURSERY_GROUND)}, ${svgUrl(NURSERY_MOTIF)}, linear-gradient(180deg,#f7fee7 0%,#d9f99d 55%,#bef264 100%)`,
    backgroundRepeat: "repeat-x, repeat, no-repeat",
    backgroundPosition: "bottom, top left, 0 0",
    backgroundSize: "auto 140px, auto, 100% 100%",
};

// Animasi pemandangan dan perpindahan kartu pohon. Mati otomatis bagi yang mengaktifkan "kurangi gerakan".
const CSS = `
@keyframes tg-sway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
@keyframes tg-drift{from{left:-22%}to{left:105%}}
@keyframes tg-slide-next{from{opacity:0;transform:translateX(48px)}to{opacity:1;transform:none}}
@keyframes tg-pop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
@keyframes tg-slide-prev{from{opacity:0;transform:translateX(-48px)}to{opacity:1;transform:none}}
.tg-sway{transform-origin:50% 100%;animation:tg-sway 6s ease-in-out infinite}
.tg-cloud{position:absolute;left:-22%;opacity:.85;animation:tg-drift linear infinite}
.tg-slide-next{animation:tg-slide-next .28s ease-out}
.tg-slide-prev{animation:tg-slide-prev .28s ease-out}
.tg-pop{animation:tg-pop .22s ease-out}
@media (prefers-reduced-motion: reduce){.tg-sway,.tg-cloud,.tg-slide-next,.tg-slide-prev,.tg-pop{animation:none}}
`;

// Tampilkan gambar; kalau file belum ada otomatis pakai ikon ilustrasi
function TreeImage({ src, fallbackIcon, alt, size = 64 }) {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return <Icon name={fallbackIcon} size={Math.round(size * 0.85)} />;
    }

    return (
        <img
            src={src}
            alt={alt}
            style={{ width: size, height: size }}
            className="object-contain"
            onError={() => setFailed(true)}
        />
    );
}

// Pilihan tab Kebun Saya / Katalog
function TabSwitch({ tab, onChange }) {
    return (
        <div className="flex rounded-2xl border border-emerald-100 bg-white p-1 shadow-sm">
            {[
                ["garden", "potted-plant", "Kebun Saya"],
                ["shop", "shopping-cart", "Katalog Bibit"],
            ].map(([key, icon, label]) => (
                <button
                    key={key}
                    onClick={() => onChange(key)}
                    title={label}
                    aria-label={label}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-sm font-bold transition ${
                        tab === key
                            ? "bg-emerald-600 text-white"
                            : "text-gray-500 hover:bg-gray-50"
                    }`}
                >
                    <Icon name={icon} size={20} />
                    {label}
                </button>
            ))}
        </div>
    );
}

/* ---------------------------------------------------------------
   TAMPILAN SATU POHON
---------------------------------------------------------------- */
const Cloud = ({ w }) => (
    <svg width={w} viewBox="0 0 90 40" aria-hidden="true">
        <g fill="#fff">
            <ellipse cx="45" cy="28" rx="40" ry="11" />
            <circle cx="30" cy="20" r="14" />
            <circle cx="54" cy="16" r="16" />
        </g>
    </svg>
);

function TreeScene({ ut, matureAt, busy, onWater, overlay, nextAction }) {
    const st = STATUS[ut.status] ?? STATUS.growing;
    const src = stageAsset(ut.tree, ut.status);
    const size =
        { growing: 150, mature: 250, wilted: 210, dead: 200 }[ut.status] ?? 150;
    const look =
        ut.status === "dead"
            ? "grayscale opacity-80"
            : ut.status === "wilted"
              ? "saturate-50"
              : "";
    const pct = Math.min(100, (ut.watering_streak / matureAt) * 100);
    const cannotWater = busy || ut.status === "dead" || ut.watered_today;

    return (
        <div className="space-y-4">
            {/* Pemandangan */}
            <div
                className="relative overflow-hidden rounded-3xl shadow-lg"
                style={{
                    height: 440,
                    background:
                        "linear-gradient(180deg, #0c2d48 0%, #1f6f8b 45%, #a7d8c8 72%)",
                }}
            >
                <Icon
                    name="sparkles"
                    size={14}
                    className="absolute left-[12%] top-[10%] opacity-70"
                />
                <Icon
                    name="sparkles"
                    size={18}
                    className="absolute left-[70%] top-[7%] opacity-60"
                />
                <Icon
                    name="sparkles"
                    size={12}
                    className="absolute left-[40%] top-[18%] opacity-60"
                />

                {/* Awan yang bergeser pelan */}
                <div
                    className="tg-cloud"
                    style={{ top: "16%", animationDuration: "60s" }}
                >
                    <Cloud w={90} />
                </div>
                <div
                    className="tg-cloud"
                    style={{
                        top: "28%",
                        animationDuration: "85s",
                        animationDelay: "-35s",
                    }}
                >
                    <Cloud w={64} />
                </div>

                {overlay}
                <span
                    className={`absolute right-3 top-3 z-20 rounded-full px-3 py-1 text-xs font-bold ${st.badge}`}
                >
                    {st.label}
                </span>

                {/* Bukit dan air */}
                <svg
                    className="absolute bottom-0 left-0 w-full"
                    style={{ height: 190 }}
                    viewBox="0 0 400 190"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0 60 Q 90 15 200 55 T 400 45 V190 H0 Z"
                        fill="#58b05a"
                    />
                    <path
                        d="M0 95 Q 110 60 230 90 T 400 80 V190 H0 Z"
                        fill="#3f9645"
                    />
                    <path
                        d="M0 150 Q 50 138 100 150 T 200 150 T 300 150 T 400 150 V190 H0 Z"
                        fill="#2f86c9"
                    />
                    <path
                        d="M0 168 Q 50 158 100 168 T 200 168 T 300 168 T 400 168 V190 H0 Z"
                        fill="#1f6fb0"
                    />
                </svg>

                {/* Maskot menemani: sedih kalau pohon layu atau mati, mengedip setelah disiram */}
                <div className="pointer-events-none absolute bottom-3 left-3 z-20">
                    <Mascot
                        expression={
                            ut.status === "dead" || ut.status === "wilted"
                                ? "sad"
                                : ut.watered_today
                                  ? "wink"
                                  : "youcandoit"
                        }
                        size={84}
                    />
                </div>

                {/* Pohon (bergoyang pelan kalau masih hidup) */}
                <div
                    className={`absolute left-1/2 z-10 -translate-x-1/2 ${look}`}
                    style={{ bottom: 100 }}
                >
                    <div className={ut.status === "dead" ? "" : "tg-sway"}>
                        <TreeImage
                            key={src}
                            src={src}
                            fallbackIcon={st.icon}
                            alt={ut.tree.name}
                            size={size}
                        />
                    </div>
                </div>
            </div>

            {/* Info dan aksi */}
            <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                    <h4 className="text-lg font-bold text-gray-800">
                        {ut.tree.name}
                    </h4>
                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                        <Icon name="dashing-away" size={16} />
                        {ut.tree.carbon_absorption_rate} kg CO₂/tahun
                    </span>
                </div>

                <div className="my-4 rounded-xl bg-gray-100 p-3 text-xs text-gray-600">
                    <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                            <Icon name="droplet" size={16} />
                            Streak siram:
                        </span>
                        <span className="font-bold text-emerald-700">
                            {ut.watering_streak} hari
                        </span>
                    </div>

                    {ut.status === "growing" && (
                        <>
                            <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
                                <div
                                    className="h-2 rounded-full bg-emerald-500 transition-all"
                                    style={{ width: `${pct}%` }}
                                ></div>
                            </div>
                            <p className="mt-1 text-[11px] text-gray-500">
                                {ut.watering_streak} / {matureAt} hari menuju
                                dewasa
                            </p>
                        </>
                    )}
                    {ut.status === "mature" && (
                        <p className="mt-2 text-[11px] font-semibold text-emerald-700">
                            Pohon sudah dewasa.
                        </p>
                    )}
                    {ut.status === "wilted" && (
                        <p className="mt-2 text-[11px] font-semibold text-amber-700">
                            Siram sekarang! Kalau 6 hari tidak disiram, pohon
                            mati.
                        </p>
                    )}
                    {ut.status === "dead" && (
                        <p className="mt-2 text-[11px] font-semibold text-red-600">
                            Pohon mati dan tidak bisa dipulihkan.
                        </p>
                    )}
                </div>

                <button
                    onClick={onWater}
                    disabled={cannotWater}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {ut.status === "dead" ? (
                        "Pohon sudah mati"
                    ) : ut.watered_today ? (
                        <>
                            <Icon name="ui:check" size={18} />
                            Sudah disiram hari ini
                        </>
                    ) : (
                        <>
                            <Icon name="droplet" size={20} />
                            Siram Pohon
                        </>
                    )}
                </button>

                {nextAction && (
                    <button
                        onClick={nextAction.onClick}
                        className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border-2 border-emerald-200 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
                    >
                        {nextAction.label}
                        <Icon name="ui:chevron-right" size={18} />
                    </button>
                )}
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------
   KARTU POHON YANG BISA DIGESER
   Satu kartu per pohon. Geser (atau pakai panah < dan >) untuk pindah ke pohon lain, lalu siram satu per satu.
---------------------------------------------------------------- */
function Arrow({ side, disabled, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={
                side === "left" ? "Pohon sebelumnya" : "Pohon berikutnya"
            }
            className={`absolute top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-emerald-700 shadow-lg backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-35 ${
                side === "left" ? "left-2" : "right-2"
            }`}
        >
            <Icon
                name={side === "left" ? "ui:chevron-left" : "ui:chevron-right"}
                size={26}
            />
        </button>
    );
}

function TreeCarousel({
    trees,
    index,
    dir,
    onIndex,
    matureAt,
    busy,
    onWater,
    onGoShop,
}) {
    const startX = useRef(null);
    const count = trees.length;
    const i = Math.min(index, Math.max(count - 1, 0));
    const ut = trees[i];

    // belum punya pohon
    if (count === 0) {
        return (
            <div className="rounded-3xl bg-white/95 p-8 text-center shadow-lg">
                <div className="mb-2 flex justify-center">
                    <Mascot expression="letsgogreen" size={110} />
                </div>
                <p className="text-lg font-black text-gray-800">
                    Kebunmu masih kosong
                </p>
                <p className="mt-1 text-sm text-gray-500">
                    Tanam pohon pertamamu, lalu rawat dengan menyiramnya.
                </p>
                <button
                    onClick={onGoShop}
                    className="mt-4 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-600"
                >
                    Beli bibit pertama
                </button>
            </div>
        );
    }

    const go = (to) => {
        if (to >= 0 && to < count && to !== i)
            onIndex(to, to > i ? "next" : "prev");
    };

    // geser ke kiri = pohon berikutnya, geser ke kanan = pohon sebelumnya
    const onPointerDown = (e) => {
        startX.current = e.clientX;
    };
    const onPointerUp = (e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
    };
    const onKeyDown = (e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
    };

    const overlay =
        count > 1 ? (
            <>
                <span className="absolute left-1/2 top-3 z-20 -translate-x-1/2 rounded-full bg-black/30 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    {i + 1} / {count}
                </span>
                <Arrow
                    side="left"
                    disabled={i === 0}
                    onClick={() => go(i - 1)}
                />
                <Arrow
                    side="right"
                    disabled={i === count - 1}
                    onClick={() => go(i + 1)}
                />
            </>
        ) : null;

    // setelah menyiram, tawarkan langsung pindah ke pohon berikutnya
    const nextAction =
        ut.watered_today && i < count - 1
            ? { label: "Pohon berikutnya", onClick: () => go(i + 1) }
            : null;

    return (
        <div className="space-y-4">
            <div
                tabIndex={0}
                role="group"
                aria-roledescription="carousel"
                aria-label="Pohon-pohonmu"
                onKeyDown={onKeyDown}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (startX.current = null)}
                style={{ touchAction: "pan-y" }}
                className="outline-none"
            >
                <div
                    key={ut.id}
                    className={
                        dir === "prev" ? "tg-slide-prev" : "tg-slide-next"
                    }
                >
                    <TreeScene
                        ut={ut}
                        matureAt={matureAt}
                        busy={busy}
                        onWater={() => onWater(ut.id)}
                        overlay={overlay}
                        nextAction={nextAction}
                    />
                </div>
            </div>

            {count > 1 && (
                <div className="flex items-center justify-center gap-2">
                    {trees.map((t, idx) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => go(idx)}
                            aria-label={`Pohon ${idx + 1}`}
                            aria-current={idx === i}
                            className={`h-2.5 rounded-full transition-all ${idx === i ? "w-6" : "w-2.5 opacity-60"} ${
                                (STATUS[t.status] ?? STATUS.growing).dot
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

/* ---------------------------------------------------------------
   UMPAN BALIK: pembelian berhasil, serta pesan singkat untuk siram dan kesalahan
---------------------------------------------------------------- */
function PurchaseModal({ tree, coinsLeft, matureAt, onSeeTree, onClose }) {
    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Pembelian berhasil"
            onClick={onClose}
        >
            <div
                className="tg-pop w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-end justify-center gap-1">
                    <Mascot expression="letsgogreen" size={110} />
                    <TreeImage
                        src="/assets/trees/sprout.png"
                        fallbackIcon="seedling"
                        alt=""
                        size={72}
                    />
                </div>
                <h3 className="mt-2 text-xl font-black text-gray-800">
                    Berhasil dibeli!
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                    Bibit <b>{tree.name}</b> sudah masuk ke kebunmu.
                </p>
                <p className="mt-2 flex items-center justify-center gap-1 text-sm font-bold text-amber-600">
                    <Icon name="coin" size={18} />-{tree.price_coins} koin, sisa{" "}
                    {coinsLeft} koin
                </p>
                <p className="mt-2 text-xs text-gray-500">
                    Siram setiap hari supaya tumbuh. Dewasa setelah disiram{" "}
                    {matureAt} hari berturut-turut.
                </p>
                <div className="mt-5 flex flex-col gap-2">
                    <button
                        type="button"
                        onClick={onSeeTree}
                        className="rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                    >
                        Lihat pohonku
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl border-2 border-gray-200 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50"
                    >
                        Lanjut belanja
                    </button>
                </div>
            </div>
        </div>
    );
}

function Toast({ type, message, onClose }) {
    // hilang sendiri setelah beberapa detik
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [message]);

    const error = type === "error";

    return (
        <div
            role="status"
            className="pointer-events-none fixed inset-x-0 z-[60] flex justify-center px-4"
            style={{ bottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
        >
            <div
                className={`tg-pop pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl border-2 bg-white py-2 pl-2 pr-3 shadow-xl ${
                    error ? "border-amber-300" : "border-emerald-300"
                }`}
            >
                <Mascot
                    expression={error ? "sad" : "wink"}
                    size={48}
                    animate={false}
                />
                <p
                    className={`text-sm font-bold ${error ? "text-amber-800" : "text-emerald-800"}`}
                >
                    {message}
                </p>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup"
                    className="ml-1 shrink-0 text-gray-400 hover:text-gray-600"
                >
                    <Icon name="ui:x" size={18} />
                </button>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------
   HALAMAN UTAMA
---------------------------------------------------------------- */
export default function GardenIndex({
    auth,
    shopTrees,
    myTrees,
    userCoins,
    matureAt = 5,
}) {
    const [busy, setBusy] = useState(false);
    const [buyingId, setBuyingId] = useState(null); // bibit yang sedang diproses
    const [notice, setNotice] = useState(null); // { type: "bought" | "success" | "error", ... }
    const [tab, setTab] = useState("garden"); // "garden" | "shop"
    const [treeIndex, setTreeIndex] = useState(0);
    const [treeDir, setTreeDir] = useState("next");

    // Satu aksi sekali jalan; preserveState supaya tab dan pohon terpilih tidak reset
    const post = (url, data = {}, handlers = {}) => {
        router.post(url, data, {
            preserveScroll: true,
            preserveState: true,
            onStart: () => setBusy(true),
            onFinish: () => {
                setBusy(false);
                setBuyingId(null);
            },
            ...handlers,
        });
    };

    const failMessage = (errs) =>
        errs?.garden ||
        Object.values(errs ?? {})[0] ||
        "Terjadi kesalahan. Coba lagi.";

    const handleBuy = (tree) => {
        if (busy) return;
        setBuyingId(tree.id);
        post(
            route("garden.buy"),
            { tree_id: tree.id },
            {
                onSuccess: () => setNotice({ type: "bought", tree }),
                onError: (errs) =>
                    setNotice({ type: "error", message: failMessage(errs) }),
            },
        );
    };

    const handleWater = (userTreeId) => {
        if (busy) return;
        post(
            route("garden.water", userTreeId),
            {},
            {
                onSuccess: () =>
                    setNotice({
                        type: "success",
                        message: "Pohon berhasil disiram!",
                    }),
                onError: (errs) =>
                    setNotice({ type: "error", message: failMessage(errs) }),
            },
        );
    };

    // Setelah membeli bibit, kartu otomatis pindah ke pohon yang baru
    const prevCount = useRef(myTrees.length);
    useEffect(() => {
        if (myTrees.length > prevCount.current) {
            setTreeDir("next");
            setTreeIndex(myTrees.length - 1);
        }
        prevCount.current = myTrees.length;
    }, [myTrees.length]);

    const activeCount = myTrees.filter(
        (t) => t.status === "growing" || t.status === "mature",
    ).length;
    const needWater = myTrees.filter(
        (t) => t.status !== "dead" && !t.watered_today,
    ).length;

    // Berapa pohon per jenis yang pernah ditanam (untuk lencana "x3")
    const ownedBySpecies = myTrees.reduce((acc, t) => {
        acc[t.tree_id] = (acc[t.tree_id] || 0) + 1;
        return acc;
    }, {});
    const maxRate = Math.max(
        1,
        ...shopTrees.map((t) => Number(t.carbon_absorption_rate) || 0),
    );

    const coinChip = (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-700 px-3 py-2 text-sm font-bold text-white shadow-lg sm:px-4">
            <Icon name="coin" size={20} />
            {userCoins}
            <span className="hidden text-xs font-normal text-emerald-200 sm:inline">
                Terra Coins
            </span>
        </div>
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            flush
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-emerald-700">
                        Kebun Virtual
                    </h2>
                    {coinChip}
                </div>
            }
        >
            <Head title="Kebun Virtual TerraGo" />
            <style>{CSS}</style>

            <div className="min-h-[calc(100vh_-_4rem)] pb-28" style={WALLPAPER}>
                <div
                    className={`mx-auto space-y-5 px-4 py-8 ${tab === "shop" ? "max-w-5xl" : "max-w-3xl"}`}
                >
                    <div className="mx-auto max-w-md">
                        <TabSwitch tab={tab} onChange={setTab} />
                    </div>

                    {/* KEBUN SAYA: kartu pohon yang bisa digeser */}
                    {tab === "garden" && (
                        <>
                            {myTrees.length > 0 && (
                                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                                    <span className="flex items-center gap-1 font-bold text-gray-700">
                                        <Icon name="deciduous-tree" size={20} />
                                        {myTrees.length} pohon ditanam
                                    </span>
                                    <span className="flex items-center gap-1 font-semibold text-emerald-700">
                                        <Icon name="ui:check" size={16} />
                                        {activeCount} aktif
                                    </span>
                                    {needWater > 0 && (
                                        <span className="flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">
                                            <Icon name="droplet" size={14} />
                                            {needWater} perlu disiram
                                        </span>
                                    )}
                                </div>
                            )}

                            <TreeCarousel
                                trees={myTrees}
                                index={treeIndex}
                                dir={treeDir}
                                onIndex={(to, dir) => {
                                    setTreeDir(dir);
                                    setTreeIndex(to);
                                }}
                                matureAt={matureAt}
                                busy={busy}
                                onWater={handleWater}
                                onGoShop={() => setTab("shop")}
                            />
                        </>
                    )}

                    {/* KATALOG BIBIT */}
                    {tab === "shop" && (
                        <>
                            {/* Spanduk toko */}
                            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-lime-500 to-emerald-500 p-5 text-white shadow-lg sm:p-6">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="min-w-0">
                                        <span className="text-[11px] font-black uppercase tracking-widest opacity-90">
                                            Toko Bibit
                                        </span>
                                        <h3 className="text-xl font-black leading-tight sm:text-2xl">
                                            Pilih bibit, tanam, lalu rawat
                                        </h3>
                                        <p className="mt-1 text-xs opacity-90 sm:text-sm">
                                            Di TerraGo, makin mahal bibitnya,
                                            makin besar serapan karbonnya.
                                            Kumpulkan koin lewat kuis untuk
                                            membelinya.
                                        </p>
                                    </div>
                                    <div className="hidden shrink-0 sm:block">
                                        <Mascot
                                            expression={
                                                shopTrees.some(
                                                    (t) =>
                                                        userCoins >=
                                                        t.price_coins,
                                                )
                                                    ? "happy"
                                                    : "hmm"
                                            }
                                            size={96}
                                        />
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                                    <span className="flex items-center gap-1 rounded-full bg-black/20 px-3 py-1">
                                        <Icon name="coin" size={16} />
                                        {userCoins} koin
                                    </span>
                                    <span className="flex items-center gap-1 rounded-full bg-black/20 px-3 py-1">
                                        <Icon name="deciduous-tree" size={16} />
                                        {shopTrees.length} jenis bibit
                                    </span>
                                    <span className="flex items-center gap-1 rounded-full bg-black/20 px-3 py-1">
                                        <Icon name="potted-plant" size={16} />
                                        {myTrees.length} pohon milikmu
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                                {shopTrees.map((tree) => {
                                    const owned = ownedBySpecies[tree.id] || 0;
                                    const canAfford =
                                        userCoins >= tree.price_coins;
                                    const barPct =
                                        ((Number(tree.carbon_absorption_rate) ||
                                            0) /
                                            maxRate) *
                                        100;

                                    return (
                                        <div
                                            key={tree.id}
                                            className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-amber-200 bg-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                                        >
                                            {owned > 0 && (
                                                <span className="absolute right-2 top-2 z-10 rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-black text-white shadow">
                                                    x{owned}
                                                </span>
                                            )}

                                            <div className="flex h-36 items-center justify-center bg-gradient-to-b from-amber-50 to-lime-100 sm:h-40">
                                                <TreeImage
                                                    key={tree.image_path}
                                                    src={tree.image_path}
                                                    fallbackIcon={
                                                        FALLBACK_ICONS[
                                                            tree.id %
                                                                FALLBACK_ICONS.length
                                                        ]
                                                    }
                                                    alt={tree.name}
                                                    size={112}
                                                />
                                            </div>

                                            <div className="bg-emerald-600 px-2 py-1 text-center text-sm font-bold text-white">
                                                {tree.name}
                                            </div>

                                            <div className="flex flex-1 flex-col items-center gap-2 p-3 text-center">
                                                <p className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                                                    <Icon
                                                        name="dashing-away"
                                                        size={16}
                                                    />
                                                    {
                                                        tree.carbon_absorption_rate
                                                    }{" "}
                                                    kg CO₂/tahun
                                                </p>
                                                <div className="h-2 w-4/5 rounded-full bg-gray-200">
                                                    <div
                                                        className="h-2 rounded-full bg-emerald-500"
                                                        style={{
                                                            width: `${barPct}%`,
                                                        }}
                                                    ></div>
                                                </div>

                                                <p className="flex items-center gap-1 text-lg font-black text-amber-600">
                                                    <Icon
                                                        name="coin"
                                                        size={22}
                                                    />
                                                    {tree.price_coins}
                                                </p>
                                                <button
                                                    onClick={() =>
                                                        handleBuy(tree)
                                                    }
                                                    disabled={
                                                        busy || !canAfford
                                                    }
                                                    className="mt-auto w-full rounded-xl bg-emerald-600 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {buyingId === tree.id
                                                        ? "Memproses..."
                                                        : canAfford
                                                          ? "Beli Bibit"
                                                          : "Koin kurang"}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* Kartu "segera hadir" supaya kisi tidak terlihat kosong */}
                                {Array.from(
                                    {
                                        length: Math.max(
                                            0,
                                            MIN_SLOTS - shopTrees.length,
                                        ),
                                    },
                                    (_, i) => (
                                        <div
                                            key={`soon-${i}`}
                                            className="flex min-h-[260px] flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-lime-500/60 bg-white/50 p-4 text-center"
                                        >
                                            <Icon
                                                name="seedling"
                                                size={44}
                                                className="opacity-50 grayscale"
                                            />
                                            <p className="text-sm font-bold text-gray-500">
                                                Segera hadir
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                Jenis bibit baru akan
                                                ditambahkan.
                                            </p>
                                        </div>
                                    ),
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {notice?.type === "bought" && (
                <PurchaseModal
                    tree={notice.tree}
                    coinsLeft={userCoins}
                    matureAt={matureAt}
                    onSeeTree={() => {
                        setTab("garden");
                        setNotice(null);
                    }}
                    onClose={() => setNotice(null)}
                />
            )}
            {notice && notice.type !== "bought" && (
                <Toast
                    type={notice.type}
                    message={notice.message}
                    onClose={() => setNotice(null)}
                />
            )}
        </AuthenticatedLayout>
    );
}
