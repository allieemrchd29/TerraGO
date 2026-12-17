<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Unit;
use App\Models\Question;
use Inertia\Inertia;

class QuizController extends Controller
{
    // Daftar unit (menu "Modul Kuis"); unit yang disembunyikan admin tidak ikut tampil
    public function index(Request $request)
    {
        $units = Unit::where('is_published', true)->withCount('questions')->orderBy('order')->get();

        return Inertia::render('Quiz/Index', [
            'units' => $units,
            'initialUnitId' => $request->query('unit') ? (int) $request->query('unit') : null,
            'completedUnitIds' => $request->user()->completedUnits()->pluck('units.id'),
        ]);
    }

    // Langsung ke soal unit yang dipilih dari dashboard
    public function show(Request $request, Unit $unit)
    {
        abort_unless($unit->is_published, 404);

        $questions = Question::where('unit_id', $unit->id)->get()->map(function ($q) {
            $q->options = is_string($q->options) ? json_decode($q->options, true) : $q->options;
            return $q;
        });

        return Inertia::render('Quiz/Play', [
            'unit' => $unit->only(['id', 'title']),
            'questions' => $questions,
            'alreadyDone' => $request->user()->completedUnits()->where('units.id', $unit->id)->exists(),
        ]);
    }

    // Ambil daftar soal per unit untuk kuis
    public function getQuestions($unitId)
    {
        $unit = Unit::where('id', $unitId)->where('is_published', true)->firstOrFail();

        return response()->json(Question::where('unit_id', $unit->id)->get());
    }

    // Selesaikan unit kuis & klaim reward (Coins + XP), hanya sekali per unit
    public function finishQuiz(Request $request)
    {
        $validated = $request->validate([
            'unit_id' => 'required|exists:units,id',
        ]);

        $user = $request->user();

        // 'attached' berisi id unit hanya kalau unit ini BARU pertama kali diselesaikan
        $result = $user->completedUnits()->syncWithoutDetaching([$validated['unit_id']]);

        if (count($result['attached']) > 0) {
            $user->terra_coins += 25;
            $user->xp += 50;
            $user->save();

            return redirect()->route('dashboard')
                ->with('message', 'Selamat! Kamu mendapatkan 25 Terra Coins & 50 XP!');
        }

        return redirect()->route('dashboard')
            ->with('message', 'Unit ini sudah pernah diselesaikan, hadiah hanya diberikan sekali.');
    }
}