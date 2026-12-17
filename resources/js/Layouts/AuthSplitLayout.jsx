import React from "react";
import { Link } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import Mascot, { MascotSay } from "@/Components/Mascot";

/* ---------- Komponen kecil yang dipakai Login & Register ---------- */

// Kolom isian membulat berbingkai hijau
export function Field({
    type = "text",
    name,
    value,
    onChange,
    placeholder,
    error,
    autoComplete,
    autoFocus,
}) {
    return (
        <div>
            <input
                type={type}
                name={name}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                autoComplete={autoComplete}
                autoFocus={autoFocus}
                className={`w-full rounded-full border-2 bg-white px-5 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none transition focus:ring-0 ${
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

// Toggle geser (pengganti checkbox)
export function Toggle({ checked, onChange, children }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className="flex items-center gap-3 text-xs text-gray-500"
        >
            <span
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    checked ? "bg-emerald-500" : "bg-gray-300"
                }`}
            >
                <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        checked ? "left-[22px]" : "left-0.5"
                    }`}
                />
            </span>
            {children}
        </button>
    );
}

// Tombol hijau mengilap
export function SubmitButton({ processing, children }) {
    return (
        <button
            type="submit"
            disabled={processing}
            className="w-full rounded-full bg-gradient-to-b from-lime-400 to-emerald-500 py-3 text-sm font-black uppercase tracking-wider text-white shadow-[0_5px_0_0_#047857] transition active:translate-y-[3px] active:shadow-[0_2px_0_0_#047857] disabled:opacity-60"
        >
            {children}
        </button>
    );
}

/* ---------- Maskot per halaman ---------- */

// Ekspresi dan ucapan maskot, dipilih dari nama route yang sedang dibuka,
// jadi file Login, Register, dan lainnya tidak perlu diubah.
const PAGE_MASCOT = {
    login: { expression: "happy", say: "Selamat datang kembali, Penjelajah!" },
    register: {
        expression: "wink",
        say: "Yuk bergabung dan tanam pohon pertamamu!",
    },
    "password.request": {
        expression: "hmm",
        say: "Lupa kata sandi? Tenang, kami bantu.",
    },
    "password.reset": {
        expression: "happy",
        say: "Buat kata sandi baru yang kuat, ya!",
    },
    "verification.notice": {
        expression: "surprised",
        say: "Cek emailmu, ada tautan verifikasi!",
    },
    "password.confirm": {
        expression: "hmm",
        say: "Ini area aman, konfirmasi dulu ya.",
    },
};

function pageMascot() {
    for (const [name, value] of Object.entries(PAGE_MASCOT)) {
        if (route().current(name)) return value;
    }
    return PAGE_MASCOT.login;
}

/* ---------- Dekorasi ---------- */

// Permata hijau yang menyembul dari tepi kartu
function Gem({ className = "" }) {
    return (
        <span
            className={`absolute z-20 rotate-45 rounded-md bg-gradient-to-br from-lime-300 to-emerald-500 shadow-[0_0_22px_rgba(74,222,128,0.9)] ${className}`}
        />
    );
}

const CHIPS = [
    ["books", "Kuis seru"],
    ["deciduous-tree", "Kebun virtual"],
    ["trophy", "Papan peringkat"],
];

// Panel kanan: pemandangan ilustrasi, tagline selaras, dan maskot yang menyapa
function ArtPanel() {
    const { expression, say } = pageMascot();

    return (
        <div
            className="relative hidden flex-1 overflow-hidden md:block"
            style={{
                backgroundImage: "url(/images/terrago-scene.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "80% 50%",
            }}
        >
            {/* Gradasi lembut di bagian atas agar teks selalu kontras dengan awan */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/75 via-white/30 to-transparent" />

            <div className="relative z-10 px-9 pt-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/15 px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#2d5a1b]">
                    🌱 Belajar Sambil Bermain
                </span>

                <h2 className="mt-3 max-w-sm text-[26px] font-black leading-snug text-[#234914]">
                    Tanam pohon virtual, rawat bumi di dunia nyata.
                </h2>

                <div className="mt-5 flex flex-wrap gap-2">
                    {CHIPS.map(([icon, label]) => (
                        <span
                            key={label}
                            className="flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3.5 py-1.5 text-xs font-extrabold text-[#2f5a1d] shadow-sm backdrop-blur-sm"
                        >
                            <Icon name={icon} size={16} />
                            {label}
                        </span>
                    ))}
                </div>
            </div>

            <div className="pointer-events-none absolute bottom-4 left-5 right-5 z-10">
                <MascotSay expression={expression} size={145}>
                    {say}
                </MascotSay>
            </div>
        </div>
    );
}

/* ---------- Layout utama ---------- */

export default function AuthSplitLayout({ title, subtitle, children, footer }) {
    const { expression } = pageMascot();

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-sky-50 to-lime-100 p-4">
            <div className="relative w-full max-w-4xl">
                <Gem className="-left-3 top-20 h-7 w-7" />
                <Gem className="-top-3 left-[38%] hidden h-6 w-6 md:block" />
                <Gem className="-bottom-3 left-[34%] hidden h-8 w-8 md:block" />

                <div className="flex overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-black/5 md:min-h-[560px]">
                    {/* Kiri: form dengan ruang bernapas lebih lega */}
                    <div className="relative z-10 flex w-full flex-col justify-center bg-white px-8 py-10 sm:px-10 md:w-[44%] md:shrink-0">
                        <div className="mb-6 flex justify-center">
                            <Link href="/" aria-label="TerraGo">
                                <img
                                    src="/images/logo-terrago.png"
                                    alt="TerraGo"
                                    className="h-11 w-auto transition-transform hover:scale-105"
                                />
                            </Link>
                        </div>

                        {/* di HP panel ilustrasi disembunyikan, jadi maskot kecil tampil di sini */}
                        <div className="mb-3 flex justify-center md:hidden">
                            <Mascot expression={expression} size={72} />
                        </div>

                        <div className="text-center">
                            <h1 className="text-xl font-black tracking-tight text-[#2d5a1b] sm:text-2xl">
                                {title}
                            </h1>
                            {subtitle && (
                                <p className="mt-1.5 text-xs font-semibold text-slate-400">
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        <div className="mt-6">{children}</div>

                        {footer && (
                            <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs font-medium text-slate-500">
                                {footer}
                            </div>
                        )}
                    </div>

                    {/* Kanan: ilustrasi (disembunyikan di layar kecil) */}
                    <ArtPanel />
                </div>
            </div>
        </div>
    );
}
