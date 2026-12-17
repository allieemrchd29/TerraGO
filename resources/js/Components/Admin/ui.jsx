import React from "react";
import Icon from "@/Components/Icon";

// Kumpulan komponen kecil untuk halaman admin

export function Modal({ title, onClose, children, size = "md" }) {
    const width = size === "lg" ? "max-w-2xl" : "max-w-lg";

    return (
        <div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 sm:items-center sm:p-4"
            onClick={onClose}
        >
            <div
                className={`max-h-[92vh] w-full ${width} overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-lg font-black text-slate-800">
                        {title}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup"
                        className="text-slate-400 hover:text-slate-600"
                    >
                        <Icon name="ui:x" size={22} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

const inputCls = (error) =>
    `w-full rounded-xl border-2 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:ring-0 ${
        error
            ? "border-red-400 focus:border-red-500"
            : "border-slate-200 focus:border-emerald-500"
    }`;

function Wrap({ label, error, children }) {
    return (
        <div>
            {label && (
                <label className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-500">
                    {label}
                </label>
            )}
            {children}
            {error && (
                <p className="mt-1 text-xs font-semibold text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}

export function TextField({
    label,
    value,
    onChange,
    error,
    type = "text",
    placeholder,
}) {
    return (
        <Wrap label={label} error={error}>
            <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className={inputCls(error)}
            />
        </Wrap>
    );
}

export function TextArea({
    label,
    value,
    onChange,
    error,
    rows = 3,
    placeholder,
}) {
    return (
        <Wrap label={label} error={error}>
            <textarea
                rows={rows}
                value={value ?? ""}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className={inputCls(error)}
            />
        </Wrap>
    );
}

export function SelectField({ label, value, onChange, error, options }) {
    return (
        <Wrap label={label} error={error}>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={inputCls(error)}
            >
                {options.map((o) => (
                    <option key={o.value} value={o.value}>
                        {o.label}
                    </option>
                ))}
            </select>
        </Wrap>
    );
}

export function Checkbox({ label, checked, onChange }) {
    return (
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            {label}
        </label>
    );
}

const VARIANTS = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700",
    soft: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
    ghost: "border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
    danger: "bg-red-500 text-white hover:bg-red-600",
    dangerSoft: "bg-red-50 text-red-600 hover:bg-red-100",
};

export function Btn({
    variant = "primary",
    className = "",
    children,
    ...props
}) {
    return (
        <button
            type="button"
            {...props}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
        >
            {children}
        </button>
    );
}

export function Badge({ tone = "slate", children }) {
    const tones = {
        slate: "bg-slate-100 text-slate-600",
        green: "bg-emerald-100 text-emerald-700",
        amber: "bg-amber-100 text-amber-700",
        red: "bg-red-100 text-red-600",
    };

    return (
        <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tones[tone]}`}
        >
            {children}
        </span>
    );
}

// Dialog konfirmasi sebelum menghapus
export function ConfirmModal({
    title,
    text,
    confirmLabel = "Hapus",
    onConfirm,
    onClose,
}) {
    return (
        <Modal title={title} onClose={onClose}>
            <p className="text-sm text-slate-600">{text}</p>
            <div className="mt-5 flex justify-end gap-2">
                <Btn variant="ghost" onClick={onClose}>
                    Batal
                </Btn>
                <Btn variant="danger" onClick={onConfirm}>
                    {confirmLabel}
                </Btn>
            </div>
        </Modal>
    );
}
