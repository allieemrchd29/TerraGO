<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Tree;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class TreeController extends Controller
{
    // Folder gambar pohon unggahan (di dalam public/), tidak perlu storage:link
    private const IMAGE_DIR = 'uploads/trees';

    private function rules(?Tree $tree = null): array
    {
        return [
            'name' => ['required', 'string', 'max:100', Rule::unique('trees', 'name')->ignore($tree?->id)],
            'price_coins' => ['required', 'integer', 'min:1', 'max:100000'],
            'carbon_absorption_rate' => ['required', 'numeric', 'min:0', 'max:100000'],
            'description' => ['nullable', 'string', 'max:1000'],
            'source_note' => ['nullable', 'string', 'max:500'],
            'is_active' => ['required', 'boolean'],
            'image' => ['nullable', 'file', 'image', 'mimes:png,jpg,jpeg,webp', 'max:2048'],
            'remove_image' => ['nullable', 'boolean'],
        ];
    }

    public function index()
    {
        // berapa kali tiap jenis pohon sudah ditanam pemain
        $planted = DB::table('user_trees')
            ->select('tree_id', DB::raw('count(*) as total'))
            ->groupBy('tree_id')
            ->pluck('total', 'tree_id');

        $trees = Tree::orderBy('price_coins')->orderBy('name')->get()->map(fn ($t) => [
            'id' => $t->id,
            'name' => $t->name,
            'price_coins' => (int) $t->price_coins,
            'carbon_absorption_rate' => (float) $t->carbon_absorption_rate,
            'description' => $t->description,
            'source_note' => $t->source_note,
            'image_url' => $t->image_path ?: null,
            'is_active' => (bool) ($t->is_active ?? true),
            'planted' => (int) ($planted[$t->id] ?? 0),
        ]);

        return Inertia::render('Admin/Trees/Index', ['trees' => $trees]);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());

        Tree::create(Arr::only($data, [
            'name', 'price_coins', 'carbon_absorption_rate', 'description', 'source_note', 'is_active',
        ]) + [
            // kolom image_path tidak boleh null di beberapa skema, jadi pakai teks kosong bila tanpa gambar
            'image_path' => $this->saveImage($request) ?? '',
        ]);

        return back();
    }

    public function update(Request $request, Tree $tree)
    {
        $data = $request->validate($this->rules($tree));
        $attributes = Arr::only($data, [
            'name', 'price_coins', 'carbon_absorption_rate', 'description', 'source_note', 'is_active',
        ]);

        if ($request->hasFile('image')) {
            // gambar baru menggantikan yang lama
            $this->deleteImage($tree->image_path);
            $attributes['image_path'] = $this->saveImage($request);
        } elseif ($request->boolean('remove_image')) {
            $this->deleteImage($tree->image_path);
            $attributes['image_path'] = '';
        }

        $tree->update($attributes);

        return back();
    }

    public function toggleActive(Tree $tree)
    {
        $tree->update(['is_active' => ! ($tree->is_active ?? true)]);

        return back();
    }

    public function destroy(Tree $tree)
    {
        // Menghapus jenis pohon yang sudah ditanam akan merusak kebun pemain, jadi cukup disembunyikan
        $planted = DB::table('user_trees')->where('tree_id', $tree->id)->count();

        if ($planted > 0) {
            return back()->withErrors([
                'tree' => "Jenis pohon ini sudah ditanam {$planted} kali. Sembunyikan saja supaya pohon pemain tidak hilang.",
            ]);
        }

        $this->deleteImage($tree->image_path);
        $tree->delete();

        return back();
    }

    /* ---------------- GAMBAR ---------------- */

    // Simpan gambar yang diunggah ke public/uploads/trees dan kembalikan alamatnya
    private function saveImage(Request $request): ?string
    {
        if (! $request->hasFile('image')) {
            return null;
        }

        $file = $request->file('image');
        $name = Str::uuid()->toString().'.'.$file->extension();
        $file->move(public_path(self::IMAGE_DIR), $name);

        return '/'.self::IMAGE_DIR.'/'.$name;
    }

    // Hapus berkas hanya kalau memang berada di folder unggahan (gambar bawaan di assets/ tidak disentuh)
    private function deleteImage(?string $path): void
    {
        $relative = ltrim((string) $path, '/');

        if ($relative !== '' && str_starts_with($relative, self::IMAGE_DIR.'/')) {
            $full = public_path($relative);

            if (is_file($full)) {
                @unlink($full);
            }
        }
    }
}