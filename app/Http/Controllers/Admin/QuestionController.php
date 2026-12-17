<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\Unit;
use Illuminate\Http\Request;
use Inertia\Inertia;

class QuestionController extends Controller
{
    private function rules(): array
    {
        return [
            'question_text' => ['required', 'string', 'max:1000'],
            'options' => ['required', 'array', 'size:4'],
            'options.*' => ['required', 'string', 'max:300', 'distinct'],
            'correct_answer' => ['required', 'integer', 'between:0,3'],
            'explanation' => ['nullable', 'string', 'max:2000'],
            'reference' => ['nullable', 'string', 'max:500'],
        ];
    }

    // pilihan jawaban tersimpan sebagai teks JSON (sama seperti seeder); bisa juga sudah berupa array
    private function decodeOptions($raw): array
    {
        $options = is_string($raw) ? json_decode($raw, true) : $raw;

        return is_array($options) ? array_values($options) : [];
    }

    public function index(Unit $unit)
    {
        $questions = Question::where('unit_id', $unit->id)->orderBy('id')->get()->map(fn ($q) => [
            'id' => $q->id,
            'question_text' => $q->question_text,
            'options' => $this->decodeOptions($q->options),
            'correct_answer' => (int) $q->correct_answer,
            'explanation' => $q->explanation,
            'reference' => $q->reference,
        ]);

        return Inertia::render('Admin/Content/Questions', [
            'unit' => [
                'id' => $unit->id,
                'title' => $unit->title,
                'is_published' => (bool) $unit->is_published,
            ],
            'questions' => $questions,
        ]);
    }

    public function store(Request $request, Unit $unit)
    {
        $data = $request->validate($this->rules());

        Question::forceCreate([
            'unit_id' => $unit->id,
            'question_text' => $data['question_text'],
            'options' => json_encode(array_values($data['options']), JSON_UNESCAPED_UNICODE),
            'correct_answer' => $data['correct_answer'],
            'explanation' => $data['explanation'] ?? null,
            'reference' => $data['reference'] ?? null,
        ]);

        return back();
    }

    public function update(Request $request, Question $question)
    {
        $data = $request->validate($this->rules());

        $question->forceFill([
            'question_text' => $data['question_text'],
            'options' => json_encode(array_values($data['options']), JSON_UNESCAPED_UNICODE),
            'correct_answer' => $data['correct_answer'],
            'explanation' => $data['explanation'] ?? null,
            'reference' => $data['reference'] ?? null,
        ])->save();

        return back();
    }

    public function destroy(Question $question)
    {
        $question->delete();

        return back();
    }
}