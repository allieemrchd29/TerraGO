import React, { useEffect, useMemo, useState } from "react";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import Icon from "@/Components/Icon";
import {
    Modal,
    TextField,
    TextArea,
    Checkbox,
    Btn,
    Badge,
    ConfirmModal,
} from "@/Components/Admin/ui";

// Gambar pohon; kalau belum ada atau gagal dimuat, tampil ikon pohon
function TreePicture({ src, size = 100 }) {
    const [failed, setFailed] = useState(false);

    if (!src || failed)
        return <Icon name="deciduous-tree" size={Math.round(size * 0.8)} />;

    return (
        <img
            src={src}
            alt=""
            style={{ height: size, width: "auto" }}
            className="object-contain"
            onError={() => setFailed(true)}
        />
    );
}

/* ---------------- FORM JENIS POHON ---------------- */
function TreeModal({ tree, onClose }) {
    const editing = !!tree;
    const form = useForm({
        name: tree?.name ?? "",
        price_coins: tree ? String(tree.price_coins) : "",
        carbon_absorption_rate: tree ? String(tree.carbon_absorption_rate) : "",
        description: tree?.description ?? "",
        source_note: tree?.source_note ?? "",
        is_active: tree?.is_active ?? true,
        image: null,
        remove_image: false,
    });

    // pratinjau: gambar yang baru dipilih, kalau tidak ada pakai gambar yang sudah tersimpan
    const picked = form.data.image;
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
        (form.data.remove_image ? null : (tree?.image_url ?? null));

    const submit = (e) => {
        e.preventDefault();

        form.transform((d) => {
            const { image, remove_image, ...rest } = d;
            return {
                ...rest,
                ...(image ? { image } : {}),
                ...(remove_image && !image ? { remove_image: true } : {}),
                // berkas hanya bisa dikirim lewat POST, jadi pengubahan "dipalsukan" sebagai PUT
                ...(editing ? { _method: "put" } : {}),
            };
        });

        form.post(
            editing
                ? route("admin.trees.update", tree.id)
                : route("admin.trees.store"),
            {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: onClose,
            },
        );
    };

    return (
        <Modal
            title={editing ? "Ubah Jenis Pohon" : "Tambah Jenis Pohon"}
            onClose={onClose}
            size="lg"
        >
            <form onSubmit={submit} className="space-y-4">
                <TextField
                    label="Nama pohon"
                    value={form.data.name}
                    onChange={(v) => form.setData("name", v)}
                    error={form.errors.name}
                    placeholder="Contoh: Mahoni"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                    <TextField
                        label="Harga (Terra Coins)"
                        type="number"
                        value={form.data.price_coins}
                        onChange={(v) => form.setData("price_coins", v)}
                        error={form.errors.price_coins}
                        placeholder="Contoh: 150"
                    />
                    <TextField
                        label="Serapan karbon (kg CO₂ per tahun)"
                        type="number"
                        value={form.data.carbon_absorption_rate}
                        onChange={(v) =>
                            form.setData("carbon_absorption_rate", v)
                        }
                        error={form.errors.carbon_absorption_rate}
                        placeholder="Contoh: 21.8"
                    />
                </div>

                <TextArea
                    label="Sumber angka serapan karbon"
                    value={form.data.source_note}
                    onChange={(v) => form.setData("source_note", v)}
                    error={form.errors.source_note}
                    rows={2}
                    placeholder="Judul jurnal atau laporan, penulis, tahun. Angka tanpa sumber sebaiknya jangan dipakai."
                />

                <TextArea
                    label="Deskripsi singkat (opsional)"
                    value={form.data.description}
                    onChange={(v) => form.setData("description", v)}
                    error={form.errors.description}
                    rows={2}
                />

                <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                        Gambar pohon (opsional)
                    </p>
                    <div className="mb-2 flex h-40 items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-b from-amber-50 to-lime-100">
                        <TreePicture
                            key={preview ?? "kosong"}
                            src={preview}
                            size={130}
                        />
                    </div>
                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => {
                            form.setData("image", e.target.files?.[0] ?? null);
                            form.setData("remove_image", false);
                        }}
                        className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:text-sm file:font-bold file:text-emerald-700 hover:file:bg-emerald-100"
                    />
                    {form.errors.image && (
                        <p className="mt-1 text-xs font-semibold text-red-500">
                            {form.errors.image}
                        </p>
                    )}
                    <p className="mt-1 text-xs text-slate-500">
                        Disarankan PNG atau WebP dengan latar transparan,
                        berbentuk kotak sekitar 512x512, pohon utuh yang sudah
                        dewasa, tanpa teks (maksimal 2 MB). Tanpa gambar,
                        katalog memakai ikon pohon.
                    </p>
                    {editing && tree.image_url && !picked && (
                        <div className="mt-2">
                            <Checkbox
                                label="Hapus gambar ini"
                                checked={form.data.remove_image}
                                onChange={(v) =>
                                    form.setData("remove_image", v)
                                }
                            />
                        </div>
                    )}
                </div>

                <Checkbox
                    label="Tampilkan di katalog toko"
                    checked={form.data.is_active}
                    onChange={(v) => form.setData("is_active", v)}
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

/* ---------------- HALAMAN ---------------- */
export default function TreesIndex({ trees = [] }) {
    const { errors } = usePage().props;
    const [modal, setModal] = useState(null);
    const close = () => setModal(null);

    const toggle = (id) =>
        router.patch(
            route("admin.trees.active", id),
            {},
            { preserveScroll: true },
        );

    const confirmDelete = (tree) =>
        setModal({
            type: "confirm",
            tree,
            onConfirm: () =>
                router.delete(route("admin.trees.destroy", tree.id), {
                    preserveScroll: true,
                    onSuccess: close,
                }),
        });

    return (
        <AdminLayout title="Katalog Pohon">
            <Head title="Katalog Pohon" />

            {errors?.tree && (
                <div className="mb-4 rounded-2xl border border-amber-300 bg-amber-100 p-3 text-sm font-semibold text-amber-800">
                    {errors.tree}
                </div>
            )}

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-xl text-sm text-slate-500">
                    Atur jenis pohon yang dijual di toko: harga, serapan karbon,
                    sumber angkanya, dan gambarnya. Perubahan harga dan serapan
                    karbon langsung berlaku, termasuk untuk pohon yang sudah
                    ditanam pemain.
                </p>
                <Btn onClick={() => setModal({ type: "tree" })}>
                    <Icon name="ui:plus" size={16} />
                    Tambah Jenis Pohon
                </Btn>
            </div>

            {trees.length === 0 ? (
                <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500 shadow-sm">
                    Belum ada jenis pohon. Klik "Tambah Jenis Pohon" untuk
                    membuat yang pertama.
                </p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {trees.map((t) => (
                        <div
                            key={t.id}
                            className={`flex flex-col rounded-3xl border-2 bg-white p-4 shadow-sm ${
                                t.is_active
                                    ? "border-slate-200"
                                    : "border-red-200 opacity-80"
                            }`}
                        >
                            <div className="flex h-36 items-center justify-center rounded-2xl bg-gradient-to-b from-amber-50 to-lime-100">
                                <TreePicture
                                    key={t.image_url ?? "kosong"}
                                    src={t.image_url}
                                    size={112}
                                />
                            </div>

                            <h3 className="mt-3 text-lg font-extrabold text-slate-800">
                                {t.name}
                            </h3>

                            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
                                <span className="flex items-center gap-1 text-amber-600">
                                    <Icon name="coin" size={18} />
                                    {t.price_coins}
                                </span>
                                <span className="flex items-center gap-1 text-emerald-700">
                                    <Icon name="dashing-away" size={18} />
                                    {t.carbon_absorption_rate} kg CO₂/tahun
                                </span>
                            </div>

                            {t.description && (
                                <p className="mt-2 text-xs text-slate-500">
                                    {t.description}
                                </p>
                            )}

                            <div className="mt-3 flex flex-wrap gap-1.5">
                                <Badge tone={t.planted > 0 ? "green" : "slate"}>
                                    Ditanam {t.planted}x
                                </Badge>
                                {!t.is_active && (
                                    <Badge tone="red">Disembunyikan</Badge>
                                )}
                                {!t.source_note && (
                                    <Badge tone="amber">Belum ada sumber</Badge>
                                )}
                                {!t.image_url && (
                                    <Badge>Belum ada gambar</Badge>
                                )}
                            </div>

                            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                                <Btn
                                    variant="soft"
                                    className="!py-1.5"
                                    onClick={() =>
                                        setModal({ type: "tree", tree: t })
                                    }
                                >
                                    Ubah
                                </Btn>
                                <Btn
                                    variant="ghost"
                                    className="!py-1.5"
                                    onClick={() => toggle(t.id)}
                                >
                                    {t.is_active ? "Sembunyikan" : "Tampilkan"}
                                </Btn>
                                <Btn
                                    variant="dangerSoft"
                                    className="!py-1.5"
                                    onClick={() => confirmDelete(t)}
                                >
                                    Hapus
                                </Btn>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {modal?.type === "tree" && (
                <TreeModal tree={modal.tree} onClose={close} />
            )}
            {modal?.type === "confirm" && (
                <ConfirmModal
                    title="Hapus jenis pohon?"
                    text={`"${modal.tree.name}" akan dihapus dari katalog secara permanen. Kalau sudah pernah ditanam pemain, penghapusan ditolak dan kamu bisa menyembunyikannya saja.`}
                    onConfirm={modal.onConfirm}
                    onClose={close}
                />
            )}
        </AdminLayout>
    );
}
