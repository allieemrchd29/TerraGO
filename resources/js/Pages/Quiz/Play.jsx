import React, { useEffect, useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";
import Icon from "@/Components/Icon";
import Mascot from "@/Components/Mascot";

const LETTERS = ["A", "B", "C", "D"];

// options bisa berupa teks JSON atau array, samakan jadi array
const normalize = (list) =>
    list.map((q) => ({
        ...q,
        options:
            typeof q.options === "string" ? JSON.parse(q.options) : q.options,
    }));

/* ---------------------------------------------------------------
   DENGARKAN PENJELASAN
   Memakai suara pembaca bawaan browser (Web Speech API), jadi tanpa berkas audio. Kualitas dan ketersediaan
   suara bahasa Indonesia bergantung pada perangkat. Berhenti sendiri saat pindah soal.
---------------------------------------------------------------- */
function ReadAloud({ text }) {
    const supported =
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        typeof SpeechSynthesisUtterance !== "undefined";
    const [speaking, setSpeaking] = useState(false);

    useEffect(
        () => () => {
            if (supported) window.speechSynthesis?.cancel?.();
        },
        [supported],
    );

    if (!supported || !text) return null;

    const toggle = () => {
        const synth = window.speechSynthesis;

        if (speaking) {
            synth.cancel();
            setSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "id-ID";
        utterance.rate = 0.95;
        const voice = synth
            .getVoices()
            .find((v) => v.lang?.toLowerCase().startsWith("id"));
        if (voice) utterance.voice = voice;
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);

        synth.cancel();
        synth.speak(utterance);
        setSpeaking(true);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-black/10 hover:bg-white"
        >
            {speaking ? (
                <>
                    <Icon name="ui:square" size={14} />
                    Berhenti
                </>
            ) : (
                <>
                    <Icon name="speaker-high-volume" size={20} />
                    Dengarkan
                </>
            )}
        </button>
    );
}

export default function QuizPlay({
    auth,
    unit,
    questions = [],
    alreadyDone = false,
}) {
    // Soal paling depan di antrean = soal yang sedang dikerjakan
    const [queue, setQueue] = useState(() => normalize(questions));
    const [totalQuestions] = useState(questions.length);
    const [selectedOption, setSelectedOption] = useState(null);
    // feedback terisi setelah menjawab; pemain menekan "Lanjut" untuk ke soal berikutnya
    const [feedback, setFeedback] = useState(null);

    const currentQuestion = queue[0] ?? null;
    const completedCount = totalQuestions - queue.length;
    const isFinished = totalQuestions > 0 && queue.length === 0;

    // Re-queue ala Duolingo: salah = soal pindah ke belakang antrean
    const handleAnswer = () => {
        if (selectedOption === null || !currentQuestion || feedback) return;

        const isCorrect =
            selectedOption === Number(currentQuestion.correct_answer);

        setFeedback({
            type: isCorrect ? "success" : "error",
            nextQueue: isCorrect
                ? queue.slice(1)
                : [...queue.slice(1), currentQuestion],
        });
    };

    const handleContinue = () => {
        setQueue(feedback.nextQueue);
        setSelectedOption(null);
        setFeedback(null);
    };

    const handleClaimReward = () => {
        router.post(route("quiz.finish"), { unit_id: unit.id });
    };

    const correctIndex = currentQuestion
        ? Number(currentQuestion.correct_answer)
        : -1;

    // Teks yang dibacakan: hasil jawaban, jawaban yang benar, lalu penjelasannya
    const spoken =
        feedback && currentQuestion
            ? [
                  feedback.type === "success"
                      ? "Jawaban benar."
                      : `Kurang tepat. Jawaban yang benar: ${currentQuestion.options[correctIndex]}.`,
                  currentQuestion.explanation,
              ]
                  .filter(Boolean)
                  .join(" ")
            : "";

    return (
        <AuthenticatedLayout
            user={auth.user}
            hideNav
            header={
                <h2 className="text-xl font-semibold leading-tight text-emerald-700">
                    {unit.title}
                </h2>
            }
        >
            <Head title={`Kuis: ${unit.title}`} />

            <div className="mx-auto max-w-2xl px-4 py-8">
                {/* Unit belum punya soal */}
                {totalQuestions === 0 && (
                    <div className="rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-md">
                        <div className="mb-2 flex justify-center">
                            <Mascot expression="sleepy" size={110} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">
                            Unit ini belum punya soal
                        </h3>
                        <Link
                            href={route("dashboard")}
                            className="mt-5 inline-block rounded-xl bg-emerald-600 px-6 py-2.5 font-bold text-white transition hover:bg-emerald-700"
                        >
                            Kembali ke Peta
                        </Link>
                    </div>
                )}

                {/* Pengerjaan soal */}
                {currentQuestion && (
                    <div className="relative rounded-2xl border border-emerald-100 bg-white p-6 shadow-md sm:p-8">
                        {/* Maskot mengintip di tepi atas kartu dan bereaksi pada jawaban */}
                        <div className="pointer-events-none absolute -top-9 right-4">
                            <Mascot
                                expression={
                                    feedback
                                        ? feedback.type === "success"
                                            ? "wink"
                                            : "sad"
                                        : selectedOption === null
                                          ? "hmm"
                                          : "happy"
                                }
                                size={52}
                                animate={!feedback}
                            />
                        </div>

                        {/* Bar atas: keluar + progres */}
                        <div className="mb-6 flex items-center gap-4">
                            <Link
                                href={route("dashboard")}
                                title="Keluar kuis"
                                aria-label="Keluar kuis"
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <Icon name="ui:x" size={22} />
                            </Link>
                            <div className="h-3 flex-1 rounded-full bg-gray-200">
                                <div
                                    className="h-3 rounded-full bg-emerald-500 transition-all duration-300"
                                    style={{
                                        width: `${(completedCount / totalQuestions) * 100}%`,
                                    }}
                                ></div>
                            </div>
                            <span className="whitespace-nowrap text-xs font-semibold text-gray-500">
                                {completedCount}/{totalQuestions}
                            </span>
                        </div>

                        <h3 className="mb-6 text-xl font-bold text-gray-900">
                            {currentQuestion.question_text}
                        </h3>

                        {/* Pilihan jawaban */}
                        <div className="mb-6 space-y-3">
                            {currentQuestion.options.map((option, idx) => {
                                const picked = selectedOption === idx;
                                let style =
                                    "border-gray-200 text-gray-700 hover:bg-gray-50";

                                if (!feedback && picked) {
                                    style =
                                        "border-emerald-600 bg-emerald-50 font-semibold text-emerald-900";
                                }
                                if (feedback && idx === correctIndex) {
                                    style =
                                        "border-green-500 bg-green-50 font-semibold text-green-900";
                                }
                                if (
                                    feedback &&
                                    picked &&
                                    idx !== correctIndex
                                ) {
                                    style =
                                        "border-red-400 bg-red-50 font-semibold text-red-800";
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedOption(idx)}
                                        disabled={!!feedback}
                                        className={`w-full rounded-xl border-2 p-4 text-left font-medium transition ${style}`}
                                    >
                                        {LETTERS[idx]}. {option}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Hasil + penjelasan setelah menjawab */}
                        {feedback && (
                            <div
                                className={`mb-6 rounded-xl p-4 text-sm ${
                                    feedback.type === "success"
                                        ? "bg-green-100 text-green-900"
                                        : "bg-amber-100 text-amber-900"
                                }`}
                            >
                                <p className="font-bold">
                                    {feedback.type === "success"
                                        ? "Jawaban benar!"
                                        : "Kurang tepat. Soal ini akan muncul lagi di akhir."}
                                </p>
                                {feedback.type === "error" && (
                                    <p className="mt-1">
                                        Jawaban yang benar:{" "}
                                        {LETTERS[correctIndex]}.{" "}
                                        {currentQuestion.options[correctIndex]}
                                    </p>
                                )}
                                {currentQuestion.explanation && (
                                    <p className="mt-2">
                                        {currentQuestion.explanation}
                                    </p>
                                )}
                                {currentQuestion.reference && (
                                    <p className="mt-2 text-xs opacity-80">
                                        Sumber: {currentQuestion.reference}
                                    </p>
                                )}
                                <div className="mt-3">
                                    <ReadAloud
                                        key={currentQuestion.id}
                                        text={spoken}
                                    />
                                </div>
                            </div>
                        )}

                        {feedback ? (
                            <button
                                onClick={handleContinue}
                                className="w-full rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700"
                            >
                                Lanjut
                            </button>
                        ) : (
                            <button
                                onClick={handleAnswer}
                                disabled={selectedOption === null}
                                className="w-full rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                            >
                                Jawab
                            </button>
                        )}
                    </div>
                )}

                {/* Selesai */}
                {isFinished && (
                    <div className="rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-md">
                        <div className="mb-2 flex justify-center">
                            <Mascot expression="letsgogreen" size={150} />
                        </div>
                        <h3 className="mb-2 text-2xl font-bold text-gray-800">
                            Unit Selesai 100%!
                        </h3>
                        <p className="mb-6 text-gray-600">
                            Kamu berhasil menjawab semua soal di unit ini.
                        </p>

                        {alreadyDone ? (
                            <p className="mb-6 text-sm text-gray-500">
                                Kamu sudah pernah menyelesaikan unit ini, jadi
                                tidak ada hadiah tambahan.
                            </p>
                        ) : (
                            <div className="mb-6 inline-flex gap-6 rounded-xl bg-emerald-50 p-4">
                                <div className="flex flex-col items-center">
                                    <span className="flex items-center gap-1 text-2xl font-black text-emerald-600">
                                        <Icon name="coin" size={26} />
                                        +25
                                    </span>
                                    <span className="text-xs font-medium text-emerald-800">
                                        Terra Coins
                                    </span>
                                </div>
                                <div className="border-r border-emerald-200"></div>
                                <div className="flex flex-col items-center">
                                    <span className="flex items-center gap-1 text-2xl font-black text-emerald-600">
                                        <Icon name="star" size={26} />
                                        +50
                                    </span>
                                    <span className="text-xs font-medium text-emerald-800">
                                        XP
                                    </span>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={handleClaimReward}
                            className="w-full rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white shadow-sm transition hover:bg-emerald-700"
                        >
                            {alreadyDone
                                ? "Kembali ke Peta"
                                : "Klaim Hadiah & Kembali ke Peta"}
                        </button>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
