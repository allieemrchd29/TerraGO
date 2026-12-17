import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import Avatar from "@/Components/Avatar";

/* Wallpaper halaman Profil, dibuat dari SVG lewat kode.
   Ganti THEME di bawah untuk memilih: "meadow" (padang bunga) atau "ocean" (laut dan mangrove). */
const THEME = "ocean";

const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const wrap = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const dots = (list, fill, o) =>
    `<g fill="${fill}" opacity="${o}">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
const flower = (x, y, s, c, o = 0.55) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${c}" opacity="${o}"><circle cx="0" cy="-8" r="6"/><circle cx="7.6" cy="-2.5" r="6"/><circle cx="4.7" cy="6.5" r="6"/><circle cx="-4.7" cy="6.5" r="6"/><circle cx="-7.6" cy="-2.5" r="6"/></g><circle r="4" fill="#fde047" opacity=".9"/></g>`;
const bubbles = (list) =>
    `<g fill="none" stroke="#fff" stroke-width="2" opacity=".75">${list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
const fish = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="#0891b2" opacity=".16"><ellipse cx="0" cy="0" rx="14" ry="7"/><path d="M12 0L24 -8V8Z"/></g>`;

const THEMES = {
    // Padang bunga: merah muda lembut dengan bunga dan bukit rumput
    meadow: {
        gradient: "linear-gradient(180deg,#fff1f2 0%,#fecdd3 55%,#fbcfe8 100%)",
        motif: wrap(
            280,
            340,
            flower(40, 60, 1, "#fb7185") +
                flower(190, 50, 0.8, "#f472b6") +
                flower(120, 170, 1.1, "#fda4af") +
                flower(230, 250, 0.9, "#fb7185") +
                flower(50, 285, 0.8, "#f9a8d4") +
                dots(
                    [
                        [100, 110, 3],
                        [230, 140, 2.5],
                        [160, 300, 3],
                        [20, 200, 2.5],
                    ],
                    "#fff",
                    0.7,
                ),
        ),
        ground: wrap(
            400,
            140,
            `<path d="M0 140V108Q100 84 200 106Q300 128 400 108V140Z" fill="#86efac"/><path d="M0 140V124Q120 102 220 122Q320 138 400 124V140Z" fill="#4ade80"/><g stroke="#15803d" stroke-width="3" opacity=".5" stroke-linecap="round"><path d="M50 140V98"/><path d="M130 140V106"/><path d="M215 140V92"/><path d="M300 140V102"/><path d="M360 140V110"/></g>` +
                flower(50, 92, 1, "#e11d48", 0.7) +
                flower(130, 100, 0.8, "#ec4899", 0.7) +
                flower(215, 86, 1.1, "#e11d48", 0.7) +
                flower(300, 96, 0.9, "#ec4899", 0.7) +
                flower(360, 104, 0.8, "#e11d48", 0.7),
        ),
    },
    // Laut dan mangrove: biru kehijauan dengan gelembung, ikan, dan akar mangrove
    ocean: {
        gradient: "linear-gradient(180deg,#ecfeff 0%,#a5f3fc 55%,#67e8f9 100%)",
        motif: wrap(
            280,
            340,
            bubbles([
                [40, 70, 8],
                [60, 50, 4],
                [200, 120, 10],
                [222, 98, 5],
                [90, 250, 7],
                [240, 290, 9],
            ]) +
                fish(120, 170, 1) +
                fish(220, 230, 0.8) +
                fish(40, 300, 0.7),
        ),
        ground: wrap(
            400,
            140,
            `<g fill="#0f766e" opacity=".26"><path d="M30 140Q22 110 36 88Q32 114 44 140Z"/><path d="M52 140Q50 104 66 84Q58 112 66 140Z"/><path d="M150 140Q142 112 156 94Q152 116 164 140Z"/><path d="M300 140Q292 108 306 86Q302 112 314 140Z"/><path d="M322 140Q320 106 336 90Q328 114 336 140Z"/></g><g stroke="#115e59" stroke-width="4" fill="none" opacity=".3" stroke-linecap="round"><path d="M206 140Q214 104 230 96"/><path d="M246 140Q238 104 230 96"/><path d="M230 96V60"/><path d="M216 140Q222 112 230 100"/></g><g fill="#115e59" opacity=".26"><circle cx="216" cy="62" r="15"/><circle cx="244" cy="62" r="15"/><circle cx="230" cy="48" r="16"/></g>`,
        ),
    },
};

const WALLPAPER = {
    backgroundImage: `${svgUrl(THEMES[THEME].ground)}, ${svgUrl(THEMES[THEME].motif)}, ${THEMES[THEME].gradient}`,
    backgroundRepeat: "repeat-x, repeat, no-repeat",
    backgroundPosition: "bottom, top left, 0 0",
    backgroundSize: "auto 140px, auto, 100% 100%",
};

function StatCard({ image, icon, value, label, imgClass = "h-10 w-10" }) {
    return (
        <div className="flex items-center gap-3.5 rounded-2xl border-2 border-gray-200 bg-white p-4 shadow-sm">
            {image ? (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                    <img
                        src={image}
                        alt={label}
                        className={`${imgClass} object-contain`}
                    />
                </div>
            ) : (
                <Icon name={icon} size={34} />
            )}
            <div className="min-w-0">
                <p className="text-xl font-extrabold leading-tight text-gray-800">
                    {value}
                </p>
                <p className="text-xs text-gray-500">{label}</p>
            </div>
        </div>
    );
}

function Badge({ a }) {
    const pct = Math.min(100, (a.value / a.target) * 100);

    return (
        <div
            className={`rounded-2xl border-2 p-4 text-center ${
                a.earned
                    ? "border-amber-300 bg-amber-50"
                    : "border-gray-200 bg-white"
            }`}
        >
            <Icon
                name={a.icon}
                size={44}
                className={`mx-auto mb-2 ${a.earned ? "" : "opacity-40 grayscale"}`}
            />
            <p className="text-sm font-bold text-gray-800">{a.title}</p>
            <p className="mt-1 text-[11px] text-gray-500">{a.desc}</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
                <div
                    className={`h-1.5 rounded-full ${a.earned ? "bg-amber-400" : "bg-emerald-400"}`}
                    style={{ width: `${pct}%` }}
                ></div>
            </div>
            <p className="mt-1 text-[10px] text-gray-400">
                {a.earned
                    ? "Tercapai"
                    : `${Math.min(a.value, a.target)} / ${a.target}`}
            </p>
        </div>
    );
}

// Lembar pilihan avatar (muncul dari bawah di HP, di tengah di laptop)
function AvatarPicker({ avatars, current, saving, onPick, onClose }) {
    return (
        <div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 sm:items-center"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-black text-slate-800">
                        Pilih Avatar
                    </h3>
                    <button
                        onClick={onClose}
                        aria-label="Tutup"
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <Icon name="ui:x" size={22} />
                    </button>
                </div>

                <div className="grid grid-cols-4 gap-3">
                    {avatars.map((a) => (
                        <button
                            key={a.id}
                            onClick={() => onPick(a.id)}
                            disabled={saving}
                            className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-2 transition disabled:opacity-60 ${
                                current === a.id
                                    ? "border-emerald-500 bg-emerald-50"
                                    : "border-transparent hover:bg-gray-50"
                            }`}
                        >
                            <Avatar id={a.id} size={60} />
                            <span className="text-[11px] font-semibold text-gray-600">
                                {a.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function ProfileShow({
    auth,
    profile,
    avatars = [],
    stats,
    achievements = [],
}) {
    const [picking, setPicking] = useState(false);
    const [saving, setSaving] = useState(false);
    const earnedCount = achievements.filter((a) => a.earned).length;

    const pickAvatar = (id) => {
        router.patch(
            route("profile.avatar"),
            { avatar: id },
            {
                preserveScroll: true,
                onStart: () => setSaving(true),
                onFinish: () => setSaving(false),
                onSuccess: () => setPicking(false),
            },
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            flush
            header={
                <h2 className="text-xl font-semibold leading-tight text-emerald-700">
                    Profil Saya
                </h2>
            }
        >
            <Head title="Profil TerraGo" />

            <div className="min-h-[calc(100vh_-_4rem)] pb-28" style={WALLPAPER}>
                <div className="mx-auto max-w-2xl space-y-8 px-4 py-8">
                    {/* Header profil */}
                    <div className="relative rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-8 text-center text-white shadow-lg">
                        <Link
                            href={route("profile.edit")}
                            title="Pengaturan akun"
                            aria-label="Pengaturan akun"
                            className="absolute right-4 top-4 opacity-90 hover:opacity-100"
                        >
                            <Icon name="ui:settings" size={22} />
                        </Link>

                        <button
                            onClick={() => setPicking(true)}
                            aria-label="Ganti avatar"
                            className="relative mx-auto block"
                        >
                            <Avatar
                                id={profile.avatar}
                                name={profile.name}
                                size={104}
                                className="border-4 border-white shadow-lg"
                            />
                            <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-emerald-600 shadow ring-1 ring-black/5">
                                <Icon name="ui:pencil" size={16} />
                            </span>
                        </button>

                        <h1 className="mt-3 text-2xl font-black">
                            {profile.name}
                        </h1>
                        <p className="text-sm opacity-90">
                            Bergabung sejak {profile.joined}
                        </p>
                    </div>

                    {/* Ringkasan */}
                    <section>
                        <h3 className="mb-3 text-lg font-extrabold text-gray-800">
                            Ringkasan
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <StatCard
                                image="/images/stats/coin.png"
                                imgClass="h-10 w-10"
                                value={stats.coins}
                                label="Terra Coins"
                            />
                            <StatCard
                                image="/images/stats/xp.png"
                                imgClass="h-9 w-9"
                                value={stats.xp}
                                label="Total XP"
                            />
                            <StatCard
                                image="/images/nav/home.png"
                                imgClass="h-11 w-11"
                                value={`${stats.completedUnits}/${stats.totalUnits}`}
                                label="Unit selesai"
                            />
                            <StatCard
                                image="/images/nav/garden.png"
                                imgClass="h-11 w-11"
                                value={stats.activeTrees}
                                label="Pohon aktif"
                            />
                            <StatCard
                                image="/images/stats/co2.png"
                                imgClass="h-14 w-14"
                                value={`${stats.carbon} kg`}
                                label="Serapan karbon/tahun"
                            />
                            <StatCard
                                image="/images/nav/leaderboard.png"
                                imgClass="h-11 w-11"
                                value={stats.rank ? `#${stats.rank}` : "-"}
                                label="Peringkat"
                            />
                        </div>
                    </section>

                    {/* Achievement */}
                    <section>
                        <div className="mb-3 flex items-end justify-between">
                            <h3 className="text-lg font-extrabold text-gray-800">
                                Pencapaian
                            </h3>
                            <span className="text-xs font-bold text-emerald-600">
                                {earnedCount} / {achievements.length} tercapai
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {achievements.map((a) => (
                                <Badge key={a.title} a={a} />
                            ))}
                        </div>
                    </section>

                    <div className="space-y-3 text-center">
                        <Link
                            href={route("profile.edit")}
                            className="block text-sm font-semibold text-gray-500 hover:text-gray-700"
                        >
                            Pengaturan akun (nama, email, kata sandi)
                        </Link>
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="w-full rounded-xl border-2 border-red-200 bg-white py-3 text-sm font-bold text-red-500 transition hover:bg-red-50"
                        >
                            Keluar
                        </Link>
                    </div>
                </div>
            </div>

            {picking && (
                <AvatarPicker
                    avatars={avatars}
                    current={profile.avatar}
                    saving={saving}
                    onPick={pickAvatar}
                    onClose={() => setPicking(false)}
                />
            )}
        </AuthenticatedLayout>
    );
}
