import React, { useEffect, useMemo, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import Icon from "@/Components/Icon";
import {
    Modal,
    TextField,
    TextArea,
    SelectField,
    Checkbox,
    Btn,
    Badge,
    ConfirmModal,
} from "@/Components/Admin/ui";

// Warna titik tema di daftar section
const THEME_DOT = {
    smog: "bg-orange-400",
    forest: "bg-emerald-500",
    sky: "bg-sky-500",
    town: "bg-amber-400",
    dusk: "bg-purple-500",
};

/* ---------------- FORM SECTION ---------------- */
function SectionModal({ section, themes, onClose }) {
    const editing = !!section;
    const form = useForm({
        title: section?.title ?? "",
        description: section?.description ?? "",
        theme: section?.theme ?? "forest",
        is_published: section?.is_published ?? true,
        wallpaper: null,
        remove_wallpaper: false,
    });

    // pratinjau: gambar yang baru dipilih, kalau tidak ada pakai gambar yang sudah tersimpan
    const picked = form.data.wallpaper;
    const pickedUrl = useMemo(
        () =>
            picked && typeof URL !== "undefined" && URL.createObjectURL
                ? URL.createObjectURL(picked)
                : null,
        [picked],
    );
    useEffect(
        () => () =>
            pickedUrl && URL.revokeObjectURL && URL.revokeObjectURL(pickedUrl),
        [pickedUrl],
    );
    const preview =
        pickedUrl ??
        (form.data.remove_wallpaper ? null : (section?.wallpaper_url ?? null));

    const submit = (e) => {
        e.preventDefault();

        form.transform((d) => {
            const { wallpaper, remove_wallpaper, ...rest } = d;
            return {
                ...rest,
                ...(wallpaper ? { wallpaper } : {}),
                ...(remove_wallpaper && !wallpaper
                    ? { remove_wallpaper: true }
                    : {}),
                // berkas hanya bisa dikirim lewat POST, jadi pengubahan "dipalsukan" sebagai PUT
                ...(editing ? { _method: "put" } : {}),
            };
        });

        form.post(
            editing
                ? route("admin.sections.update", section.id)
                : route("admin.sections.store"),
            {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: onClose,
            },
        );
    };

    return (
        <Modal
            title={editing ? "Ubah Section" : "Tambah Section"}
            onClose={onClose}
        >
            <form onSubmit={submit} className="space-y-4">
                <TextField
                    label="Judul"
                    value={form.data.title}
                    onChange={(v) => form.setData("title", v)}
                    error={form.errors.title}
                    placeholder="Contoh: SECTION 6: ENERGI LAUT"
                />
                <TextArea
                    label="Deskripsi"
                    value={form.data.description}
                    onChange={(v) => form.setData("description", v)}
                    error={form.errors.description}
                />
                <SelectField
                    label="Tema warna di peta"
                    value={form.data.theme}
                    onChange={(v) => form.setData("theme", v)}
                    error={form.errors.theme}
                    options={themes.map((t) => ({
                        value: t.key,
                        label: t.label,
                    }))}
                />

                <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                        Wallpaper latar section (opsional)
                    </p>
                    {preview && (
                        <img
                            src={preview}
                            alt="Pratinjau wallpaper"
                            className="mb-2 h-32 w-full rounded-xl border border-slate-200 object-cover"
                        />
                    )}
                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => {
                            form.setData(
                                "wallpaper",
                                e.target.files?.[0] ?? null,
                            );
                            form.setData("remove_wallpaper", false);
                        }}
                        className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:text-sm file:font-bold file:text-emerald-700 hover:file:bg-emerald-100"
                    />
                    {form.errors.wallpaper && (
                        <p className="mt-1 text-xs font-semibold text-red-500">
                            {form.errors.wallpaper}
                        </p>
                    )}
                    <p className="mt-1 text-xs text-slate-500">
                        Disarankan lebar sekitar 1600px, format WebP atau JPG,
                        di bawah 300 KB (maksimal 3 MB), tanpa teks, maskot,
                        atau tombol di dalam gambar. Kosongkan untuk memakai
                        tema warna bawaan.
                    </p>
                    {editing && section.wallpaper_url && !picked && (
                        <div className="mt-2">
                            <Checkbox
                                label="Hapus wallpaper (kembali ke tema bawaan)"
                                checked={form.data.remove_wallpaper}
                                onChange={(v) =>
                                    form.setData("remove_wallpaper", v)
                                }
                            />
                        </div>
                    )}
                </div>

                <Checkbox
                    label="Tampilkan di game"
                    checked={form.data.is_published}
                    onChange={(v) => form.setData("is_published", v)}
                />
                <div className="flex justify-end gap-2 pt-1">
                    <Btn variant="ghost" onClick={onClose}>
                        Batal
                    </Btn>
                    <Btn type="submit" disabled={form.processing}>
                        Simpan
                    </Btn>
                </div>
            </form>
        </Modal>
    );
}

/* ---------------- FORM UNIT ---------------- */
function UnitModal({ unit, sectionId, sections, icons, onClose }) {
    const editing = !!unit;
    const form = useForm({
        title: unit?.title ?? "",
        description: unit?.description ?? "",
        section_id: String(
            unit?.section_id ?? sectionId ?? sections[0]?.id ?? "",
        ),
        icon: unit?.icon ?? "",
        is_published: unit?.is_published ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        const opts = { preserveScroll: true, onSuccess: onClose };
        form.transform((d) => ({ ...d, icon: d.icon || null }));
        if (editing) form.put(route("admin.units.update", unit.id), opts);
        else form.post(route("admin.units.store"), opts);
    };

    return (
        <Modal
            title={editing ? "Ubah Unit" : "Tambah Unit"}
            onClose={onClose}
            size="lg"
        >
            <form onSubmit={submit} className="space-y-4">
                <TextField
                    label="Judul unit"
                    value={form.data.title}
                    onChange={(v) => form.setData("title", v)}
                    error={form.errors.title}
                    placeholder="Contoh: Unit 26: Energi Laut"
                />
                <TextArea
                    label="Deskripsi singkat"
                    value={form.data.description}
                    onChange={(v) => form.setData("description", v)}
                    error={form.errors.description}
                    rows={2}
                />
                <SelectField
                    label="Masuk ke section"
                    value={form.data.section_id}
                    onChange={(v) => form.setData("section_id", v)}
                    error={form.errors.section_id}
                    options={sections.map((s) => ({
                        value: String(s.id),
                        label: s.title,
                    }))}
                />

                <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                        Ikon di peta
                    </p>
                    <div className="grid max-h-44 grid-cols-6 gap-2 overflow-y-auto rounded-xl border-2 border-slate-100 p-2 sm:grid-cols-8">
                        <button
                            type="button"
                            onClick={() => form.setData("icon", "")}
                            className={`flex h-11 items-center justify-center rounded-lg border-2 text-[10px] font-bold ${
                                form.data.icon === ""
                                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                    : "border-transparent text-slate-400 hover:bg-slate-50"
                            }`}
                        >
                            Otomatis
                        </button>
                        {icons.map((name) => (
                            <button
                                key={name}
                                type="button"
                                title={name}
                                onClick={() => form.setData("icon", name)}
                                className={`flex h-11 items-center justify-center rounded-lg border-2 ${
                                    form.data.icon === name
                                        ? "border-emerald-500 bg-emerald-50"
                                        : "border-transparent hover:bg-slate-50"
                                }`}
                            >
                                <Icon name={name} size={28} />
                            </button>
                        ))}
                    </div>
                    {form.errors.icon && (
                        <p className="mt-1 text-xs font-semibold text-red-500">
                            {form.errors.icon}
                        </p>
                    )}
                </div>

                <Checkbox
                    label="Tampilkan di game"
                    checked={form.data.is_published}
                    onChange={(v) => form.setData("is_published", v)}
                />
                <div className="flex justify-end gap-2 pt-1">
                    <Btn variant="ghost" onClick={onClose}>
                        Batal
                    </Btn>
                    <Btn type="submit" disabled={form.processing}>
                        Simpan
                    </Btn>
                </div>
            </form>
        </Modal>
    );
}

/* ---------------- BARIS UNIT ---------------- */
function UnitRow({ unit, index, onEdit, onDelete }) {
    const move = (direction) =>
        router.post(
            route("admin.units.move", unit.id),
            { direction },
            { preserveScroll: true },
        );
    const toggle = () =>
        router.patch(
            route("admin.units.publish", unit.id),
            {},
            { preserveScroll: true },
        );

    return (
        <li className="flex flex-wrap items-center gap-3 py-3">
            <span className="w-6 text-center text-xs font-black text-slate-400">
                {index + 1}
            </span>
            <Icon name={unit.icon || "seedling"} size={34} />

            <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-slate-800">
                    {unit.title}
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                    <Badge tone={unit.questions_count > 0 ? "green" : "amber"}>
                        {unit.questions_count} soal
                    </Badge>
                    <Badge>{unit.completions} pemain selesai</Badge>
                    {!unit.is_published && (
                        <Badge tone="red">Disembunyikan</Badge>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
                <Btn
                    variant="ghost"
                    className="!px-2.5 !py-1.5"
                    onClick={() => move("up")}
                    aria-label="Naikkan"
                    title="Naikkan"
                >
                    <Icon name="ui:chevron-up" size={16} />
                </Btn>
                <Btn
                    variant="ghost"
                    className="!px-2.5 !py-1.5"
                    onClick={() => move("down")}
                    aria-label="Turunkan"
                    title="Turunkan"
                >
                    <Icon name="ui:chevron-down" size={16} />
                </Btn>
                <Btn variant="ghost" className="!py-1.5" onClick={toggle}>
                    {unit.is_published ? "Sembunyikan" : "Tampilkan"}
                </Btn>
                <Link
                    href={route("admin.questions.index", unit.id)}
                    className="inline-flex items-center rounded-xl bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700 hover:bg-emerald-100"
                >
                    Kelola soal
                </Link>
                <Btn variant="soft" className="!py-1.5" onClick={onEdit}>
                    Ubah
                </Btn>
                <Btn
                    variant="dangerSoft"
                    className="!py-1.5"
                    onClick={onDelete}
                >
                    Hapus
                </Btn>
            </div>
        </li>
    );
}

/* ---------------- HALAMAN ---------------- */
export default function ContentIndex({
    sections = [],
    unassigned = [],
    themes = [],
    icons = [],
}) {
    const { errors } = usePage().props;
    const [modal, setModal] = useState(null);
    const close = () => setModal(null);

    const moveSection = (id, direction) =>
        router.post(
            route("admin.sections.move", id),
            { direction },
            { preserveScroll: true },
        );

    const confirmDeleteUnit = (unit) =>
        setModal({
            type: "confirm",
            title: "Hapus unit?",
            text: `Unit "${unit.title}" beserta ${unit.questions_count} soalnya akan dihapus permanen.`,
            onConfirm: () =>
                router.delete(route("admin.units.destroy", unit.id), {
                    preserveScroll: true,
                    onSuccess: close,
                }),
        });

    const confirmDeleteSection = (section) =>
        setModal({
            type: "confirm",
            title: "Hapus section?",
            text: `Section "${section.title}" akan dihapus permanen.`,
            onConfirm: () =>
                router.delete(route("admin.sections.destroy", section.id), {
                    preserveScroll: true,
                    onSuccess: close,
                }),
        });

    return (
        <AdminLayout title="Konten Pembelajaran">
            <Head title="Konten Pembelajaran" />

            {errors?.content && (
                <div className="mb-4 rounded-2xl border border-amber-300 bg-amber-100 p-3 text-sm font-semibold text-amber-800">
                    {errors.content}
                </div>
            )}

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500">
                    Atur section, unit, dan soal yang tampil di peta game.
                    Perubahan langsung terlihat oleh pemain.
                </p>
                <Btn onClick={() => setModal({ type: "section" })}>
                    <Icon name="ui:plus" size={16} />
                    Tambah Section
                </Btn>
            </div>

            <div className="space-y-5">
                {sections.map((s, si) => (
                    <section
                        key={s.id}
                        className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className={`h-3 w-3 rounded-full ${THEME_DOT[s.theme] ?? "bg-slate-400"}`}
                                    ></span>
                                    {s.wallpaper_url && (
                                        <img
                                            src={s.wallpaper_url}
                                            alt=""
                                            className="h-9 w-14 rounded-lg border border-slate-200 object-cover"
                                        />
                                    )}
                                    <h3 className="text-lg font-extrabold text-slate-800">
                                        {s.title}
                                    </h3>
                                    {!s.is_published && (
                                        <Badge tone="red">Disembunyikan</Badge>
                                    )}
                                </div>
                                {s.description && (
                                    <p className="mt-1 text-xs text-slate-500">
                                        {s.description}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <Btn
                                    variant="ghost"
                                    className="!px-2.5 !py-1.5"
                                    onClick={() => moveSection(s.id, "up")}
                                    aria-label="Naikkan section"
                                    title="Naikkan"
                                >
                                    <Icon name="ui:chevron-up" size={16} />
                                </Btn>
                                <Btn
                                    variant="ghost"
                                    className="!px-2.5 !py-1.5"
                                    onClick={() => moveSection(s.id, "down")}
                                    aria-label="Turunkan section"
                                    title="Turunkan"
                                >
                                    <Icon name="ui:chevron-down" size={16} />
                                </Btn>
                                <Btn
                                    variant="soft"
                                    className="!py-1.5"
                                    onClick={() =>
                                        setModal({
                                            type: "section",
                                            section: s,
                                        })
                                    }
                                >
                                    Ubah
                                </Btn>
                                <Btn
                                    variant="dangerSoft"
                                    className="!py-1.5"
                                    onClick={() => confirmDeleteSection(s)}
                                >
                                    Hapus
                                </Btn>
                            </div>
                        </div>

                        {s.units.length === 0 ? (
                            <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-500">
                                Section ini belum punya unit.
                            </p>
                        ) : (
                            <ul className="mt-3 divide-y divide-slate-100">
                                {s.units.map((u, ui) => (
                                    <UnitRow
                                        key={u.id}
                                        unit={u}
                                        index={ui}
                                        onEdit={() =>
                                            setModal({ type: "unit", unit: u })
                                        }
                                        onDelete={() => confirmDeleteUnit(u)}
                                    />
                                ))}
                            </ul>
                        )}

                        <div className="mt-3">
                            <Btn
                                variant="ghost"
                                onClick={() =>
                                    setModal({ type: "unit", sectionId: s.id })
                                }
                            >
                                <Icon name="ui:plus" size={16} />
                                Tambah Unit
                            </Btn>
                        </div>
                    </section>
                ))}

                {sections.length === 0 && (
                    <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500 shadow-sm">
                        Belum ada section. Klik "Tambah Section" untuk memulai,
                        atau jalankan{" "}
                        <code>php artisan db:seed --class=SectionSeeder</code>.
                    </p>
                )}

                {unassigned.length > 0 && (
                    <section className="rounded-3xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-5">
                        <h3 className="text-lg font-extrabold text-amber-800">
                            Unit yang belum punya section
                        </h3>
                        <p className="text-xs text-amber-700">
                            Unit ini belum tampil di game. Klik Ubah lalu pilih
                            section-nya.
                        </p>
                        <ul className="mt-3 divide-y divide-amber-100">
                            {unassigned.map((u, ui) => (
                                <UnitRow
                                    key={u.id}
                                    unit={u}
                                    index={ui}
                                    onEdit={() =>
                                        setModal({ type: "unit", unit: u })
                                    }
                                    onDelete={() => confirmDeleteUnit(u)}
                                />
                            ))}
                        </ul>
                    </section>
                )}
            </div>

            {modal?.type === "section" && (
                <SectionModal
                    section={modal.section}
                    themes={themes}
                    onClose={close}
                />
            )}
            {modal?.type === "unit" && (
                <UnitModal
                    unit={modal.unit}
                    sectionId={modal.sectionId}
                    sections={sections}
                    icons={icons}
                    onClose={close}
                />
            )}
            {modal?.type === "confirm" && (
                <ConfirmModal
                    title={modal.title}
                    text={modal.text}
                    onConfirm={modal.onConfirm}
                    onClose={close}
                />
            )}
        </AdminLayout>
    );
}
