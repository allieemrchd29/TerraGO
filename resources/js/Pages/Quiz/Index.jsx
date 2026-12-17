import React, { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import axios from "axios";

export default function QuizIndex({
    auth,
    units,
    initialUnitId = null,
    completedUnitIds = [],
}) {
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [queue, setQueue] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [selectedOption, setSelectedOption] = useState(null);
    const [feedback, setFeedback] = useState(null);
    const [completedCount, setCompletedCount] = useState(0);
    const [totalQuestions, setTotalQuestions] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    // Load soal saat unit dipilih
    const startQuiz = async (unitId) => {
        const response = await axios.get(`/api/quiz/${unitId}`);
        const questions = response.data.map((q) => ({
            ...q,
            options:
                typeof q.options === "string"
                    ? JSON.parse(q.options)
                    : q.options,
        }));

        setSelectedUnit(unitId);
        setQueue(questions);
        setTotalQuestions(questions.length);
        setCompletedCount(0);
        setIsFinished(false);
        if (questions.length > 0) {
            setCurrentQuestion(questions[0]);
        }
    };

    // Kalau datang dari dashboard (?unit=ID), langsung mulai unit itu
    useEffect(() => {
        if (initialUnitId) startQuiz(initialUnitId);
    }, []);

    // Unit ini sudah pernah diselesaikan sebelumnya?
    const alreadyDone = completedUnitIds.includes(Number(selectedUnit));

    // Logika Re-Queue Loop ketika menjawab
    const handleAnswer = () => {
        if (selectedOption === null || !currentQuestion) return;

        const isCorrect = selectedOption === currentQuestion.correct_answer;

        if (isCorrect) {
            setFeedback({ type: "success", message: "Jawaban Benar!" });
            setCompletedCount((prev) => prev + 1);

            // Hapus soal dari antrean
            const nextQueue = queue.slice(1);
            setQueue(nextQueue);

            setTimeout(() => {
                setFeedback(null);
                setSelectedOption(null);
                if (nextQueue.length > 0) {
                    setCurrentQuestion(nextQueue[0]);
                } else {
                    setIsFinished(true);
                }
            }, 1200);
        } else {
            setFeedback({
                type: "error",
                message:
                    "Jawaban Kurang Tepat! Soal diputar ke antrean belakang.",
            });

            // RE-QUEUE LOOP: Pindahkan soal ke urutan paling belakang antrean
            const updatedQueue = [...queue.slice(1), currentQuestion];
            setQueue(updatedQueue);

            setTimeout(() => {
                setFeedback(null);
                setSelectedOption(null);
                setCurrentQuestion(updatedQueue[0]);
            }, 1500);
        }
    };

    // Klaim Hadiah saat kuis selesai 100% (kirim id unit ke server)
    const handleClaimReward = () => {
        router.post(
            route("quiz.finish"),
            { unit_id: selectedUnit },
            {
                onSuccess: () =>
                    alert(
                        alreadyDone
                            ? "Unit ini sudah pernah diselesaikan, hadiah hanya diberikan sekali."
                            : "Selamat! Koin dan XP telah ditambahkan ke akunmu!",
                    ),
            },
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-emerald-700 leading-tight">
                    Modul Belajar & Kuis TerraGo
                </h2>
            }
        >
            <Head title="Kuis TerraGo" />

            <div className="py-8 max-w-4xl mx-auto sm:px-6 lg:px-8">
                {/* Tampilan Pilih Unit */}
                {!selectedUnit && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {units.map((unit) => (
                            <div
                                key={unit.id}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 hover:shadow-md transition"
                            >
                                <h3 className="text-lg font-bold text-gray-800">
                                    {unit.title}
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    {unit.questions_count} Soal Studi Kasus
                                </p>
                                <button
                                    onClick={() => startQuiz(unit.id)}
                                    className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-xl transition"
                                >
                                    Mulai Kuis Unit
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Tampilan Pengerjaan Kuis */}
                {selectedUnit && !isFinished && currentQuestion && (
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-emerald-100">
                        {/* Progress Bar */}
                        <div className="flex justify-between items-center mb-4 text-sm font-medium text-gray-600">
                            <span>
                                Progres Unit: {completedCount} /{" "}
                                {totalQuestions} Selesai
                            </span>
                            <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-semibold">
                                Sisa Antrean: {queue.length} Soal
                            </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
                            <div
                                className="bg-emerald-500 h-2.5 rounded-full transition-all duration-300"
                                style={{
                                    width: `${(completedCount / totalQuestions) * 100}%`,
                                }}
                            ></div>
                        </div>

                        {/* Pertanyaan */}
                        <h3 className="text-xl font-bold text-gray-900 mb-6">
                            {currentQuestion.question_text}
                        </h3>

                        {/* Pilihan Jawaban */}
                        <div className="space-y-3 mb-6">
                            {currentQuestion.options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedOption(idx)}
                                    className={`w-full text-left p-4 rounded-xl border font-medium transition ${
                                        selectedOption === idx
                                            ? "border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold"
                                            : "border-gray-200 hover:bg-gray-50 text-gray-700"
                                    }`}
                                >
                                    {String.fromCharCode(65 + idx)}. {option}
                                </button>
                            ))}
                        </div>

                        {/* Pesan Feedback (Benar / Salah) */}
                        {feedback && (
                            <div
                                className={`p-4 rounded-xl mb-6 text-sm font-semibold ${
                                    feedback.type === "success"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-amber-100 text-amber-800"
                                }`}
                            >
                                {feedback.message}
                            </div>
                        )}

                        {/* Tombol Submit */}
                        <div className="flex justify-between items-center">
                            <button
                                onClick={() => setSelectedUnit(null)}
                                className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                            >
                                ← Keluar Kuis
                            </button>
                            <button
                                onClick={handleAnswer}
                                disabled={selectedOption === null}
                                className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold py-2.5 px-6 rounded-xl transition"
                            >
                                Jawab Soal
                            </button>
                        </div>
                    </div>
                )}

                {/* Tampilan Selesai Kuis */}
                {isFinished && (
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-emerald-100 text-center">
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
                            🎉
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            Unit Selesai 100%!
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Kamu telah berhasil menjawab semua soal kuis di unit
                            ini.
                        </p>

                        {alreadyDone ? (
                            <p className="mb-6 text-sm text-gray-500">
                                Kamu sudah pernah menyelesaikan unit ini, jadi
                                tidak ada hadiah tambahan.
                            </p>
                        ) : (
                            <div className="inline-flex gap-4 bg-emerald-50 p-4 rounded-xl mb-6">
                                <div>
                                    <span className="block text-2xl font-black text-emerald-600">
                                        +25
                                    </span>
                                    <span className="text-xs text-emerald-800 font-medium">
                                        Terra Coins
                                    </span>
                                </div>
                                <div className="border-r border-emerald-200"></div>
                                <div>
                                    <span className="block text-2xl font-black text-emerald-600">
                                        +50
                                    </span>
                                    <span className="text-xs text-emerald-800 font-medium">
                                        XP
                                    </span>
                                </div>
                            </div>
                        )}

                        <div>
                            <button
                                onClick={handleClaimReward}
                                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-sm"
                            >
                                {alreadyDone
                                    ? "Kembali ke Dashboard"
                                    : "Klaim Hadiah & Kembali ke Dashboard"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
