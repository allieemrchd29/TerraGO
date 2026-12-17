import React, { useRef, useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import Avatar from "@/Components/Avatar";

/* Wallpaper halaman Pengaturan, sama dengan halaman Profil (Show.jsx), dibuat dari SVG lewat kode.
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

/* ---------------------------------------------------------------
   KOMPONEN KECIL
---------------------------------------------------------------- */
function Card({ icon, title, desc, danger = false, children }) {
    return (
        <section
            className={`rounded-3xl border-2 bg-white p-5 shadow-sm sm:p-6 ${
                danger ? "border-red-200" : "border-gray-200"
            }`}
        >
            <div className="mb-5 flex items-start gap-3">
                <Icon name={icon} size={38} />
                <div>
                    <h3
                        className={`text-lg font-extrabold ${danger ? "text-red-600" : "text-gray-800"}`}
                    >
                        {title}
                    </h3>
                    <p className="text-xs text-gray-500">{desc}</p>
                </div>
            </div>
            {children}
        </section>
    );
}

// Kolom isian membulat berbingkai hijau, dengan label kecil di atasnya
function Field({
    label,
    type = "text",
    value,
    onChange,
    error,
    autoComplete,
    inputRef,
    autoFocus,
    required,
}) {
    return (
        <div>
            <label className="mb-1 block pl-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                {label}
            </label>
            <input
                ref={inputRef}
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                autoComplete={autoComplete}
                autoFocus={autoFocus}
                required={required}
                className={`w-full rounded-full border-2 bg-white px-5 py-3 text-sm text-gray-700 outline-none transition focus:ring-0 ${
                    error
                        ? "border-red-400 focus:border-red-500"
                        : "border-emerald-300 focus:border-emerald-500"
                }`}
            />
            {error && (
                <p className="mt-1 pl-4 text-xs font-semibold text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}

function SaveButton({ processing, children }) {
    return (
        <button
            type="submit"
            disabled={processing}
            className="rounded-full bg-gradient-to-b from-lime-400 to-emerald-500 px-8 py-3 text-sm font-black uppercase tracking-wider text-white shadow-[0_5px_0_0_#047857] transition active:translate-y-[3px] active:shadow-[0_2px_0_0_#047857] disabled:opacity-60"
        >
            {children}
        </button>
    );
}

// Tulisan "Tersimpan" yang muncul sebentar setelah berhasil
function SavedNote({ show }) {
    if (!show) return null;
    return (
        <span className="flex items-center gap-1 text-sm font-bold text-emerald-600">
            <Icon name="ui:check" size={16} />
            Tersimpan
        </span>
    );
}

/* ---------------------------------------------------------------
   1. INFORMASI AKUN (nama dan email)
---------------------------------------------------------------- */
function InfoForm({ mustVerifyEmail, status }) {
    const user = usePage().props.auth.user;
    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route("profile.update"), { preserveScroll: true });
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <Field
                label="Nama"
                value={data.name}
                onChange={(v) => setData("name", v)}
                error={errors.name}
                autoComplete="name"
                required
            />
            <Field
                label="Email"
                type="email"
                value={data.email}
                onChange={(v) => setData("email", v)}
                error={errors.email}
                autoComplete="username"
                required
            />

            {mustVerifyEmail && user.email_verified_at === null && (
                <div className="rounded-2xl bg-amber-50 p-3 text-xs text-amber-800">
                    Emailmu belum terverifikasi.{" "}
                    <Link
                        href={route("verification.send")}
                        method="post"
                        as="button"
                        className="font-bold underline"
                    >
                        Kirim ulang email verifikasi.
                    </Link>
                    {status === "verification-link-sent" && (
                        <p className="mt-1 font-semibold text-green-700">
                            Tautan verifikasi baru sudah dikirim ke emailmu.
                        </p>
                    )}
                </div>
            )}

            <div className="flex items-center gap-4 pt-1">
                <SaveButton processing={processing}>Simpan</SaveButton>
                <SavedNote show={recentlySuccessful} />
            </div>
        </form>
    );
}

/* ---------------------------------------------------------------
   2. UBAH KATA SANDI
---------------------------------------------------------------- */
function PasswordForm() {
    const currentRef = useRef(null);
    const newRef = useRef(null);
    const {
        data,
        setData,
        put,
        errors,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("password.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errs) => {
                if (errs.password) {
                    reset("password", "password_confirmation");
                    newRef.current?.focus();
                }
                if (errs.current_password) {
                    reset("current_password");
                    currentRef.current?.focus();
                }
            },
        });
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <Field
                label="Kata sandi saat ini"
                type="password"
                value={data.current_password}
                onChange={(v) => setData("current_password", v)}
                error={errors.current_password}
                autoComplete="current-password"
                inputRef={currentRef}
            />
            <Field
                label="Kata sandi baru"
                type="password"
                value={data.password}
                onChange={(v) => setData("password", v)}
                error={errors.password}
                autoComplete="new-password"
                inputRef={newRef}
            />
            <Field
                label="Konfirmasi kata sandi baru"
                type="password"
                value={data.password_confirmation}
                onChange={(v) => setData("password_confirmation", v)}
                error={errors.password_confirmation}
                autoComplete="new-password"
            />

            <div className="flex items-center gap-4 pt-1">
                <SaveButton processing={processing}>Simpan</SaveButton>
                <SavedNote show={recentlySuccessful} />
            </div>
        </form>
    );
}

/* ---------------------------------------------------------------
   3. HAPUS AKUN (dengan konfirmasi kata sandi)
---------------------------------------------------------------- */
function DeleteAccount() {
    const [open, setOpen] = useState(false);
    const pwRef = useRef(null);
    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: "",
    });

    const close = () => {
        setOpen(false);
        clearErrors();
        reset();
    };

    const submit = (e) => {
        e.preventDefault();
        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => close(),
            onError: () => pwRef.current?.focus(),
            onFinish: () => reset(),
        });
    };

    return (
        <>
            <p className="mb-4 text-sm text-gray-600">
                Setelah akun dihapus, semua datamu (progres kuis, koin, dan
                pohon) ikut terhapus dan tidak bisa dikembalikan.
            </p>
            <button
                onClick={() => setOpen(true)}
                className="rounded-full border-2 border-red-300 bg-white px-6 py-2.5 text-sm font-bold text-red-500 transition hover:bg-red-50"
            >
                Hapus Akun
            </button>

            {open && (
                <div
                    className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 sm:items-center"
                    onClick={close}
                >
                    <form
                        onSubmit={submit}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md space-y-4 rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <Icon name="warning" size={36} />
                                <h3 className="text-lg font-black text-slate-800">
                                    Yakin ingin menghapus akun?
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={close}
                                aria-label="Tutup"
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <Icon name="ui:x" size={22} />
                            </button>
                        </div>

                        <p className="text-sm text-gray-600">
                            Masukkan kata sandimu untuk memastikan ini memang
                            kamu. Tindakan ini tidak bisa dibatalkan.
                        </p>

                        <Field
                            label="Kata sandi"
                            type="password"
                            value={data.password}
                            onChange={(v) => setData("password", v)}
                            error={errors.password}
                            inputRef={pwRef}
                            autoFocus
                        />

                        <div className="flex justify-end gap-3 pt-1">
                            <button
                                type="button"
                                onClick={close}
                                className="rounded-full border-2 border-gray-200 bg-white px-6 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-full bg-red-500 px-6 py-2.5 text-sm font-black text-white shadow-[0_4px_0_0_#b91c1c] transition active:translate-y-[2px] active:shadow-[0_2px_0_0_#b91c1c] disabled:opacity-60"
                            >
                                Hapus Akun
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}

/* ---------------------------------------------------------------
   HALAMAN
---------------------------------------------------------------- */
export default function Edit({ mustVerifyEmail, status }) {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            flush
            header={
                <h2 className="text-xl font-semibold leading-tight text-emerald-700">
                    Pengaturan Akun
                </h2>
            }
        >
            <Head title="Pengaturan Akun" />

            <div className="min-h-[calc(100vh_-_4rem)] pb-28" style={WALLPAPER}>
                <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
                    <Link
                        href={route("profile.show")}
                        className="inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-gray-700 shadow backdrop-blur hover:bg-white"
                    >
                        <Icon name="ui:arrow-left" size={14} />
                        Kembali ke Profil
                    </Link>

                    {/* Ringkasan akun */}
                    <div className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-5 text-white shadow-lg">
                        <Avatar
                            id={auth.user.avatar}
                            name={auth.user.name}
                            size={64}
                            className="border-4 border-white shadow"
                        />
                        <div className="min-w-0">
                            <p className="truncate text-xl font-black">
                                {auth.user.name}
                            </p>
                            <p className="truncate text-sm opacity-90">
                                {auth.user.email}
                            </p>
                        </div>
                    </div>

                    <Card
                        icon="bust-in-silhouette"
                        title="Informasi Akun"
                        desc="Ubah nama dan alamat email akunmu."
                    >
                        <InfoForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                        />
                    </Card>

                    <Card
                        icon="locked-with-key"
                        title="Ubah Kata Sandi"
                        desc="Pakai kata sandi yang panjang dan acak supaya akunmu aman."
                    >
                        <PasswordForm />
                    </Card>

                    <Card
                        icon="warning"
                        title="Hapus Akun"
                        desc="Hapus akunmu beserta seluruh datanya secara permanen."
                        danger
                    >
                        <DeleteAccount />
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
