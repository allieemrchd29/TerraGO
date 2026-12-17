import React from "react";
import { Head, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import Icon from "@/Components/Icon";
import Avatar from "@/Components/Avatar";

function Stat({ icon, value, label, tone = "emerald" }) {
    const tones = {
        emerald: "border-emerald-200",
        amber: "border-amber-200",
        sky: "border-sky-200",
        violet: "border-violet-200",
    };

    return (
        <div
            className={`flex items-center gap-4 rounded-2xl border-2 bg-white p-4 shadow-sm ${tones[tone]}`}
        >
            <Icon name={icon} size={44} />
            <div>
                <p className="text-2xl font-black leading-tight text-slate-800">
                    {value}
                </p>
                <p className="text-xs font-semibold text-slate-500">{label}</p>
            </div>
        </div>
    );
}

export default function AdminDashboard({ stats, recentUsers = [] }) {
    return (
        <AdminLayout title="Ringkasan">
            <Head title="Panel Admin" />

            {route().has("admin.content.index") ? (
                <Link
                    href={route("admin.content.index")}
                    className="mb-6 flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-5 text-white shadow-lg transition hover:from-emerald-600 hover:to-teal-600"
                >
                    <div className="flex items-center gap-4">
                        <Icon name="books" size={52} />
                        <div>
                            <p className="text-lg font-black">
                                Kelola Konten Pembelajaran
                            </p>
                            <p className="text-sm opacity-90">
                                Tambah dan ubah section, unit, dan soal. Atur
                                urutan, sembunyikan unit, dan isi penjelasan
                                jawaban.
                            </p>
                        </div>
                    </div>
                    <span className="hidden shrink-0 rounded-full bg-white/20 px-4 py-2 text-sm font-bold sm:inline">
                        Buka
                    </span>
                </Link>
            ) : (
                <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
                    Fitur kelola konten belum terpasang. Salin route admin yang
                    baru ke <code>routes/web.php</code>, lalu jalankan{" "}
                    <code>php artisan optimize:clear</code>.
                </div>
            )}

            {route().has("admin.trees.index") && (
                <Link
                    href={route("admin.trees.index")}
                    className="mb-6 flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-lime-500 to-emerald-500 p-5 text-white shadow-lg transition hover:from-lime-600 hover:to-emerald-600"
                >
                    <div className="flex items-center gap-4">
                        <Icon name="deciduous-tree" size={52} />
                        <div>
                            <p className="text-lg font-black">
                                Kelola Katalog Pohon
                            </p>
                            <p className="text-sm opacity-90">
                                Tambah jenis pohon, atur harga dan serapan
                                karbon, isi sumbernya, dan unggah gambarnya.
                            </p>
                        </div>
                    </div>
                    <span className="hidden shrink-0 rounded-full bg-white/20 px-4 py-2 text-sm font-bold sm:inline">
                        Buka
                    </span>
                </Link>
            )}

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Stat
                    icon="busts-in-silhouette"
                    value={stats.players}
                    label="Pemain terdaftar"
                />
                <Stat
                    icon="shield"
                    value={stats.admins}
                    label="Admin"
                    tone="violet"
                />
                <Stat
                    icon="books"
                    value={stats.units}
                    label="Unit kuis"
                    tone="sky"
                />
                <Stat
                    icon="red-question-mark"
                    value={stats.questions}
                    label="Soal"
                    tone="sky"
                />
                <Stat
                    icon="deciduous-tree"
                    value={stats.tree_types}
                    label="Jenis pohon di katalog"
                    tone="amber"
                />
                <Stat
                    icon="potted-plant"
                    value={stats.trees_planted}
                    label="Pohon yang sudah ditanam"
                    tone="amber"
                />
                <Stat
                    icon="check-mark-button"
                    value={stats.unit_completions}
                    label="Unit diselesaikan (total)"
                />
            </section>

            <section className="mt-8 rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-lg font-extrabold text-slate-800">
                    Pemain terbaru
                </h3>

                {recentUsers.length === 0 ? (
                    <p className="text-sm text-slate-500">
                        Belum ada pemain terdaftar.
                    </p>
                ) : (
                    <ul className="divide-y divide-slate-100">
                        {recentUsers.map((u) => (
                            <li
                                key={u.id}
                                className="flex items-center gap-3 py-3"
                            >
                                <Avatar id={u.avatar} name={u.name} size={42} />
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-bold text-slate-800">
                                        {u.name}
                                    </p>
                                    <p className="truncate text-xs text-slate-500">
                                        {u.email}
                                    </p>
                                </div>
                                <span className="shrink-0 text-xs text-slate-400">
                                    {u.joined}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </AdminLayout>
    );
}
