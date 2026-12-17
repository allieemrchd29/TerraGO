import React, { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import Avatar from "@/Components/Avatar";

const METRICS = [
    { key: "carbon", label: "Karbon" },
    { key: "trees", label: "Pohon" },
];

// Minimal jumlah baris peringkat yang ditampilkan (sisanya slot kosong)
const MIN_ROWS = 7;

/* Wallpaper hutan, dibuat dari SVG lewat kode (sama gayanya dengan Beranda) */
const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const wrap = (w, h, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const leaf = (x, y, r, fill, o) =>
    `<path d="M0 0C16-12 36-4 36 18C16 22 2 14 0 0Z" fill="${fill}" opacity="${o}" transform="translate(${x} ${y}) rotate(${r})"/>`;

const MOTIF = wrap(
    280,
    340,
    leaf(40, 60, -20, "#15803d", 0.12) +
        leaf(190, 40, 35, "#16a34a", 0.1) +
        leaf(120, 170, 10, "#15803d", 0.1) +
        leaf(230, 250, -40, "#16a34a", 0.12) +
        leaf(50, 280, 25, "#15803d", 0.1) +
        `<g fill="#fff" opacity=".6"><circle cx="90" cy="110" r="3"/><circle cx="220" cy="140" r="2.5"/><circle cx="150" cy="300" r="3"/></g>`,
);
const GROUND = wrap(
    400,
    140,
    `<g fill="#166534" opacity=".28"><rect x="38" y="112" width="6" height="28"/><path d="M41 42L68 114H14Z"/><rect x="116" y="104" width="7" height="36"/><circle cx="119" cy="92" r="26"/><rect x="196" y="112" width="6" height="28"/><path d="M199 52L224 114H174Z"/><rect x="276" y="100" width="7" height="40"/><circle cx="279" cy="86" r="30"/><rect x="352" y="116" width="6" height="24"/><path d="M355 62L378 118H332Z"/></g>`,
);
const WALLPAPER = {
    backgroundImage: `${svgUrl(GROUND)}, ${svgUrl(MOTIF)}, linear-gradient(180deg,#fffbeb 0%,#ecfccb 55%,#bbf7d0 100%)`,
    backgroundRepeat: "repeat-x, repeat, no-repeat",
    backgroundPosition: "bottom, top left, 0 0",
    backgroundSize: "auto 140px, auto, 100% 100%",
};

// Nilai hijau di kanan, sesuai tab yang aktif
const valueOf = (row, metric) =>
    metric === "trees" ? `${row.tree_count} pohon` : `${row.carbon} kg`;

// Subteks abu-abu di bawah nama
const subtitleOf = (row, metric) =>
    metric === "trees" ? (
        <span className="inline-flex items-center gap-1">
            <Icon name="dashing-away" size={14} />
            {row.carbon} kg CO₂/tahun
        </span>
    ) : (
        <span className="inline-flex items-center gap-1">
            <Icon name="deciduous-tree" size={14} />
            {row.tree_count} pohon aktif
        </span>
    );

// Kalimat selisih ke peringkat di atas
const gapText = (me, above, metric) => {
    if (!above) return "Kamu ada di puncak papan peringkat!";

    const diff =
        metric === "trees"
            ? above.tree_count - me.tree_count
            : Math.round((above.carbon - me.carbon) * 100) / 100;

    if (diff <= 0)
        return `Nilaimu sama dengan peringkat #${above.rank}. Yang membedakan adalah kriteria pembanding berikutnya.`;

    return metric === "trees"
        ? `Tambah ${diff} pohon aktif lagi untuk naik ke peringkat #${above.rank}.`
        : `Tambah ${diff} kg lagi untuk naik ke peringkat #${above.rank}.`;
};

function RankNumber({ rank }) {
    const style =
        rank === 1
            ? "text-2xl italic text-amber-400"
            : rank === 2
              ? "text-2xl italic text-gray-400"
              : rank === 3
                ? "text-2xl italic text-orange-500"
                : "text-sm text-gray-400";

    return (
        <span className={`w-8 text-center font-black ${style}`}>{rank}</span>
    );
}

function Row({ row, metric, isMe, pinned = false }) {
    return (
        <div
            className={`flex items-center gap-3 px-4 py-3 ${
                pinned
                    ? "bg-amber-100/70"
                    : `border-b border-amber-100 last:border-b-0 ${isMe ? "bg-amber-50" : ""}`
            }`}
        >
            <RankNumber rank={row.rank} />
            <Avatar id={row.avatar} name={row.name} size={44} />

            <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-gray-800">
                    {row.name}
                    {isMe && (
                        <span className="ml-1 text-xs font-semibold text-amber-600">
                            (kamu)
                        </span>
                    )}
                </p>
                <p className="text-xs text-gray-400">
                    {subtitleOf(row, metric)}
                </p>
            </div>

            <p className="font-black text-emerald-600">
                {valueOf(row, metric)}
            </p>
        </div>
    );
}

// Slot peringkat yang belum ada pemainnya
function EmptyRow({ rank }) {
    return (
        <div className="flex items-center gap-3 border-b border-amber-100 px-4 py-3 last:border-b-0">
            <span className="w-8 text-center text-sm font-black text-gray-300">
                {rank}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-amber-200 text-amber-300">
                <Icon name="ui:user-plus" size={18} />
            </span>
            <p className="flex-1 text-sm font-semibold text-gray-300">
                Menunggu pemain
            </p>
            <p className="font-black text-gray-200">-</p>
        </div>
    );
}

// Satu tempat di podium (juara 1, 2, atau 3)
const PODIUM = {
    1: { h: 118, size: 72, color: "from-amber-300 to-amber-400" },
    2: { h: 88, size: 60, color: "from-slate-200 to-slate-300" },
    3: { h: 68, size: 60, color: "from-orange-300 to-orange-400" },
};

function PodiumSpot({ row, place, metric, isMe }) {
    const cfg = PODIUM[place];

    return (
        <div className="flex w-1/3 flex-col items-center">
            {row ? (
                <>
                    <div
                        className={`rounded-full ${isMe ? "ring-4 ring-emerald-400 ring-offset-2" : ""}`}
                    >
                        <Avatar
                            id={row.avatar}
                            name={row.name}
                            size={cfg.size}
                        />
                    </div>
                    <p className="mt-2 max-w-full truncate px-1 text-sm font-bold text-gray-800">
                        {row.name}
                    </p>
                    <p className="text-xs font-black text-emerald-600">
                        {valueOf(row, metric)}
                    </p>
                </>
            ) : (
                <>
                    <div
                        className="flex items-center justify-center rounded-full border-2 border-dashed border-amber-300 text-amber-300"
                        style={{ width: cfg.size, height: cfg.size }}
                    >
                        <Icon
                            name="ui:user-plus"
                            size={Math.round(cfg.size * 0.4)}
                        />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-gray-400">
                        Kosong
                    </p>
                    <p className="text-xs text-gray-300">-</p>
                </>
            )}
            <div
                className={`mt-2 flex w-full items-start justify-center rounded-t-xl bg-gradient-to-b ${cfg.color} pt-2 text-2xl font-black italic text-white shadow-inner`}
                style={{ height: cfg.h }}
            >
                {place}
            </div>
        </div>
    );
}

export default function LeaderboardIndex({ auth, boards = {} }) {
    const [metric, setMetric] = useState("carbon");
    const [view, setView] = useState("board"); // "board" | "mine"

    const {
        leaders = [],
        me = null,
        total = 0,
        around = [],
    } = boards[metric] ?? {};
    const myId = auth.user.id;
    const above = me ? around.find((r) => r.rank === me.rank - 1) : null;

    // Podium (3 teratas), daftar (peringkat 4 dst), dan slot kosong supaya kartu terlihat penuh
    const rest = leaders.slice(3);
    const shown = Math.max(leaders.length, 3);
    const emptyRanks = Array.from(
        { length: Math.max(0, MIN_ROWS - shown) },
        (_, i) => shown + i + 1,
    );
    const meInList = leaders.some((l) => l.id === myId);

    return (
        <AuthenticatedLayout
            user={auth.user}
            flush
            header={
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-extrabold leading-tight text-emerald-800">
                        Papan Peringkat Hutan
                    </h2>

                    <div className="flex items-center rounded-xl border border-[#d6e2bd] bg-white p-1 shadow-sm">
                        {METRICS.map((t) => (
                            <button
                                key={t.key}
                                onClick={() => setMetric(t.key)}
                                className={`rounded-lg px-3 py-1 text-xs font-extrabold transition sm:text-sm ${
                                    metric === t.key
                                        ? "bg-emerald-600 text-white shadow-xs"
                                        : "text-gray-500 hover:text-gray-700"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>
            }
        >
            <Head title="Papan Peringkat TerraGo" />

            <div className="min-h-[calc(100vh_-_4rem)] pb-28" style={WALLPAPER}>
                <div className="mx-auto w-full max-w-4xl px-4 pb-4 pt-6">
                    {/* Kartu */}
                    <div className="overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-b from-amber-50 to-white shadow-md">
                        <div className="flex bg-amber-200/60">
                            {[
                                ["board", "Peringkat"],
                                ["mine", "Posisiku"],
                            ].map(([key, label]) => (
                                <button
                                    key={key}
                                    onClick={() => setView(key)}
                                    className={`flex-1 py-3 text-center text-base font-black transition ${
                                        view === key
                                            ? "bg-gradient-to-b from-amber-100 to-amber-50 text-amber-900"
                                            : "text-amber-600 hover:text-amber-800"
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        {/* TAB PERINGKAT */}
                        {view === "board" && (
                            <>
                                {/* Podium juara 1-3: urutan tampil 2, 1, 3 */}
                                <div className="flex items-end justify-center gap-2 border-b border-amber-100 bg-gradient-to-b from-amber-100/60 to-transparent px-4 pt-6">
                                    {[2, 1, 3].map((place) => (
                                        <PodiumSpot
                                            key={place}
                                            place={place}
                                            row={leaders[place - 1] ?? null}
                                            metric={metric}
                                            isMe={
                                                leaders[place - 1]?.id === myId
                                            }
                                        />
                                    ))}
                                </div>

                                {/* Peringkat 4 dst */}
                                {rest.map((row) => (
                                    <Row
                                        key={row.id}
                                        row={row}
                                        metric={metric}
                                        isMe={row.id === myId}
                                    />
                                ))}

                                {/* Slot kosong */}
                                {emptyRanks.map((rank) => (
                                    <EmptyRow
                                        key={`empty-${rank}`}
                                        rank={rank}
                                    />
                                ))}

                                {/* Kalau kamu di luar daftar, sematkan barismu di bawah */}
                                {me && !meInList && (
                                    <div className="border-t-2 border-amber-200">
                                        <p className="py-1 text-center text-gray-300">
                                            ···
                                        </p>
                                        <Row
                                            row={me}
                                            metric={metric}
                                            isMe
                                            pinned
                                        />
                                    </div>
                                )}
                            </>
                        )}

                        {/* TAB POSISIKU */}
                        {view === "mine" &&
                            (me ? (
                                <>
                                    <div className="px-5 py-6 text-center">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                            Peringkatmu
                                        </p>
                                        <p className="mt-1 text-6xl font-black italic text-amber-400">
                                            #{me.rank}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            dari {total} pemain ·{" "}
                                            <span className="font-bold text-emerald-600">
                                                {valueOf(me, metric)}
                                            </span>
                                        </p>
                                        <p className="mx-auto mt-4 max-w-xs rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                                            {gapText(me, above, metric)}
                                        </p>
                                    </div>

                                    <p className="border-t border-amber-100 px-4 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-gray-400">
                                        Di sekitarmu
                                    </p>
                                    {around.map((row) => (
                                        <Row
                                            key={row.id}
                                            row={row}
                                            metric={metric}
                                            isMe={row.id === myId}
                                        />
                                    ))}
                                </>
                            ) : (
                                <p className="py-8 text-center text-sm text-gray-400">
                                    Posisimu belum tersedia.
                                </p>
                            ))}
                    </div>

                    {total < MIN_ROWS && (
                        <p className="mt-3 text-center text-xs font-semibold text-emerald-800">
                            Ajak temanmu bergabung supaya papan peringkat makin
                            ramai!
                        </p>
                    )}
                    <p className="mt-2 text-center text-[11px] text-gray-500">
                        Karbon adalah estimasi serapan pohon aktif (tumbuh atau
                        dewasa). Pohon yang layu atau mati tidak dihitung.
                    </p>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
