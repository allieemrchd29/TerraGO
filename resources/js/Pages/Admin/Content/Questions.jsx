import React, { useState } from "react";
import { Head, Link, router, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import Icon from "@/Components/Icon";
import {
    Modal,
    TextField,
    TextArea,
    Btn,
    Badge,
    ConfirmModal,
} from "@/Components/Admin/ui";

const LETTERS = ["A", "B", "C", "D"];

/* ---------------- FORM SOAL ---------------- */
function QuestionModal({ unit, question, onClose }) {
    const editing = !!question;
    const form = useForm({
        question_text: question?.question_text ?? "",
        options:
            question?.options?.length === 4
                ? question.options
                : ["", "", "", ""],
        correct_answer: question?.correct_answer ?? 0,
        explanation: question?.explanation ?? "",
        reference: question?.reference ?? "",
    });

    const setOption = (i, value) =>
        form.setData(
            "options",
            form.data.options.map((o, idx) => (idx === i ? value : o)),
        );

    const submit = (e) => {
        e.preventDefault();
        const opts = { preserveScroll: true, onSuccess: onClose };
        if (editing)
            form.put(route("admin.questions.update", question.id), opts);
        else form.post(route("admin.questions.store", unit.id), opts);
    };

    return (
        <Modal
            title={editing ? "Ubah Soal" : "Tambah Soal"}
            onClose={onClose}
            size="lg"
        >
            <form onSubmit={submit} className="space-y-4">
                <TextArea
                    label="Pertanyaan"
                    value={form.data.question_text}
                    onChange={(v) => form.setData("question_text", v)}
                    error={form.errors.question_text}
                    rows={3}
                />

                <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                        Pilihan jawaban (pilih lingkaran untuk jawaban yang
                        benar)
                    </p>
                    <div className="space-y-2">
                        {LETTERS.map((letter, i) => (
                            <div key={letter}>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="correct"
                                        checked={
                                            Number(form.data.correct_answer) ===
                                            i
                                        }
                                        onChange={() =>
                                            form.setData("correct_answer", i)
                                        }
                                        aria-label={`Jawaban benar ${letter}`}
                                        className="h-4 w-4 border-slate-300 text-emerald-600 focus:ring-emerald-500"
                                    />
                                    <span className="w-5 text-sm font-black text-slate-500">
                                        {letter}
                                    </span>
                                    <input
                                        type="text"
                                        value={form.data.options[i]}
                                        onChange={(e) =>
                                            setOption(i, e.target.value)
                                        }
                                        placeholder={`Pilihan ${letter}`}
                                        className={`w-full rounded-xl border-2 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-0 ${
                                            form.errors[`options.${i}`]
                                                ? "border-red-400"
                                                : Number(
                                                        form.data
                                                            .correct_answer,
                                                    ) === i
                                                  ? "border-emerald-400"
                                                  : "border-slate-200 focus:border-emerald-500"
                                        }`}
                                    />
                                </div>
                                {form.errors[`options.${i}`] && (
                                    <p className="ml-7 mt-1 text-xs font-semibold text-red-500">
                                        {form.errors[`options.${i}`]}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                    {form.errors.options && (
                        <p className="mt-1 text-xs font-semibold text-red-500">
                            {form.errors.options}
                        </p>
                    )}
                </div>

                <TextArea
                    label="Penjelasan (tampil setelah pemain menjawab, boleh dikosongkan)"
                    value={form.data.explanation}
                    onChange={(v) => form.setData("explanation", v)}
                    error={form.errors.explanation}
                    rows={3}
                />
                <TextField
                    label="Sumber (boleh dikosongkan)"
                    value={form.data.reference}
                    onChange={(v) => form.setData("reference", v)}
                    error={form.errors.reference}
                    placeholder="Contoh: IPCC AR6 Synthesis Report (2023)"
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
export default function Questions({ unit, questions = [] }) {
    const [modal, setModal] = useState(null);
    const close = () => setModal(null);

    const confirmDelete = (q) =>
        setModal({
            type: "confirm",
            onConfirm: () =>
                router.delete(route("admin.questions.destroy", q.id), {
                    preserveScroll: true,
                    onSuccess: close,
                }),
        });

    return (
        <AdminLayout>
            <Head title={`Soal: ${unit.title}`} />

            <Link
                href={route("admin.content.index")}
                className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-slate-500 hover:text-slate-700"
            >
                <Icon name="ui:arrow-left" size={16} />
                Kembali ke Konten
            </Link>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-black text-slate-800">
                        {unit.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                        <Badge tone={questions.length > 0 ? "green" : "amber"}>
                            {questions.length} soal
                        </Badge>
                        {!unit.is_published && (
                            <Badge tone="red">Unit disembunyikan</Badge>
                        )}
                    </div>
                </div>
                <Btn onClick={() => setModal({ type: "question" })}>
                    <Icon name="ui:plus" size={16} />
                    Tambah Soal
                </Btn>
            </div>

            {questions.length === 0 ? (
                <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500 shadow-sm">
                    Unit ini belum punya soal. Klik "Tambah Soal" untuk membuat
                    yang pertama.
                </p>
            ) : (
                <ol className="space-y-4">
                    {questions.map((q, i) => (
                        <li
                            key={q.id}
                            className="rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <p className="font-bold text-slate-800">
                                    <span className="mr-2 text-slate-400">
                                        {i + 1}.
                                    </span>
                                    {q.question_text}
                                </p>
                                <div className="flex shrink-0 gap-1.5">
                                    <Btn
                                        variant="soft"
                                        className="!py-1.5"
                                        onClick={() =>
                                            setModal({
                                                type: "question",
                                                question: q,
                                            })
                                        }
                                    >
                                        Ubah
                                    </Btn>
                                    <Btn
                                        variant="dangerSoft"
                                        className="!py-1.5"
                                        onClick={() => confirmDelete(q)}
                                    >
                                        Hapus
                                    </Btn>
                                </div>
                            </div>

                            <ul className="mt-3 space-y-1.5">
                                {q.options.map((o, oi) => (
                                    <li
                                        key={oi}
                                        className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm ${
                                            oi === q.correct_answer
                                                ? "bg-emerald-50 font-semibold text-emerald-800"
                                                : "text-slate-600"
                                        }`}
                                    >
                                        <span className="w-5 font-black text-slate-400">
                                            {LETTERS[oi]}
                                        </span>
                                        <span className="flex-1">{o}</span>
                                        {oi === q.correct_answer && (
                                            <Icon name="ui:check" size={16} />
                                        )}
                                    </li>
                                ))}
                            </ul>

                            {(q.explanation || q.reference) && (
                                <div className="mt-3 space-y-1 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                                    {q.explanation && (
                                        <p>
                                            <span className="font-bold">
                                                Penjelasan:
                                            </span>{" "}
                                            {q.explanation}
                                        </p>
                                    )}
                                    {q.reference && (
                                        <p>
                                            <span className="font-bold">
                                                Sumber:
                                            </span>{" "}
                                            {q.reference}
                                        </p>
                                    )}
                                </div>
                            )}
                        </li>
                    ))}
                </ol>
            )}

            {modal?.type === "question" && (
                <QuestionModal
                    unit={unit}
                    question={modal.question}
                    onClose={close}
                />
            )}
            {modal?.type === "confirm" && (
                <ConfirmModal
                    title="Hapus soal?"
                    text="Soal ini akan dihapus permanen."
                    onConfirm={modal.onConfirm}
                    onClose={close}
                />
            )}
        </AdminLayout>
    );
}
