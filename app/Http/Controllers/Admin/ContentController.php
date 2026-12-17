<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Section;
use App\Models\Unit;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ContentController extends Controller
{
    // Folder gambar wallpaper section (di dalam public/), tidak perlu storage:link
    private const WALLPAPER_DIR = 'uploads/wallpapers';

    // Tema section di peta game. Kunci harus sama dengan THEMES di resources/js/Pages/Dashboard.jsx
    public const THEMES = [
        'smog' => 'Kabut industri (jingga)',
        'forest' => 'Hutan (hijau)',
        'sky' => 'Langit dan angin (biru)',
        'town' => 'Kota hijau (kuning)',
        'dusk' => 'Senja berbintang (ungu)',
    ];

    // Pilihan ikon unit (nama ikon dari set Fluent Emoji, dipakai lewat Components/Icon.jsx)
    public const ICONS = [
        'globe-showing-asia-australia', 'sun-behind-cloud', 'dashing-away', 'footprints', 'thermometer',
        'counterclockwise-arrows-button', 'seedling', 'deciduous-tree', 'water-wave', 'potted-plant',
        'shield', 'handshake', 'snowflake', 'high-voltage', 'light-bulb',
        'recycling-symbol', 'package', 'fork-and-knife-with-plate', 'bicycle', 'shopping-cart',
        'bullseye', 'world-map', 'graduation-cap', 'balance-scale', 'magnifying-glass-tilted-left',
        'factory', 'sun', 'fire', 'droplet', 'evergreen-tree', 'palm-tree', 'herb', 'cherry-blossom',
        'maple-leaf', 'books', 'hammer-and-wrench', 'trophy', 'star', 'coin', 'memo', 'bar-chart',
        'house', 'leaf-fluttering-in-wind', 'wastebasket',
    ];

    public function index()
    {
        // jumlah pemain yang sudah menyelesaikan tiap unit
        $completions = DB::table('unit_user')
            ->select('unit_id', DB::raw('count(*) as total'))
            ->groupBy('unit_id')
            ->pluck('total', 'unit_id');

        $units = Unit::withCount('questions')->orderBy('order')->get()->map(fn ($u) => [
            'id' => $u->id,
            'title' => $u->title,
            'description' => $u->description,
            'order' => $u->order,
            'section_id' => $u->section_id,
            'icon' => $u->icon,
            'is_published' => (bool) $u->is_published,
            'questions_count' => $u->questions_count,
            'completions' => (int) ($completions[$u->id] ?? 0),
        ]);

        $sections = Section::orderBy('order')->get()->map(fn ($s) => [
            'id' => $s->id,
            'title' => $s->title,
            'description' => $s->description,
            'order' => $s->order,
            'theme' => $s->theme,
            'is_published' => (bool) $s->is_published,
            'wallpaper_url' => $s->wallpaper_path ? '/'.$s->wallpaper_path : null,
            'units' => $units->where('section_id', $s->id)->values(),
        ]);

        return Inertia::render('Admin/Content/Index', [
            'sections' => $sections,
            'unassigned' => $units->whereNull('section_id')->values(),
            'themes' => collect(self::THEMES)->map(fn ($label, $key) => ['key' => $key, 'label' => $label])->values(),
            'icons' => self::ICONS,
        ]);
    }

    /* ---------------- WALLPAPER ---------------- */

    // Simpan gambar yang diunggah ke public/uploads/wallpapers dan kembalikan lokasinya
    private function saveWallpaper(Request $request): ?string
    {
        if (! $request->hasFile('wallpaper')) {
            return null;
        }

        $file = $request->file('wallpaper');
        $name = Str::uuid()->toString().'.'.$file->extension();
        $file->move(public_path(self::WALLPAPER_DIR), $name);

        return self::WALLPAPER_DIR.'/'.$name;
    }

    // Hapus berkas hanya kalau memang berada di folder wallpaper (bukan file lain)
    private function deleteWallpaper(?string $path): void
    {
        if ($path && str_starts_with($path, self::WALLPAPER_DIR.'/')) {
            $full = public_path($path);

            if (is_file($full)) {
                @unlink($full);
            }
        }
    }

    /* ---------------- SECTION ---------------- */

    private function sectionRules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'theme' => ['required', Rule::in(array_keys(self::THEMES))],
            'is_published' => ['required', 'boolean'],
            'wallpaper' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'remove_wallpaper' => ['nullable', 'boolean'],
        ];
    }

    public function storeSection(Request $request)
    {
        $data = $request->validate($this->sectionRules());

        Section::create(Arr::only($data, ['title', 'description', 'theme', 'is_published']) + [
            'wallpaper_path' => $this->saveWallpaper($request),
            'order' => (Section::max('order') ?? 0) + 1,
        ]);

        return back();
    }

    public function updateSection(Request $request, Section $section)
    {
        $data = $request->validate($this->sectionRules());
        $attributes = Arr::only($data, ['title', 'description', 'theme', 'is_published']);

        if ($request->hasFile('wallpaper')) {
            // gambar baru menggantikan yang lama
            $this->deleteWallpaper($section->wallpaper_path);
            $attributes['wallpaper_path'] = $this->saveWallpaper($request);
        } elseif ($request->boolean('remove_wallpaper')) {
            $this->deleteWallpaper($section->wallpaper_path);
            $attributes['wallpaper_path'] = null;
        }

        $section->update($attributes);

        return back();
    }

    public function destroySection(Section $section)
    {
        if ($section->units()->exists()) {
            return back()->withErrors(['content' => 'Section ini masih berisi unit. Pindahkan atau hapus unitnya dulu.']);
        }

        $section->delete();
        $this->deleteWallpaper($section->wallpaper_path);

        return back();
    }

    public function moveSection(Request $request, Section $section)
    {
        $request->validate(['direction' => ['required', Rule::in(['up', 'down'])]]);

        $neighbor = $request->direction === 'up'
            ? Section::where('order', '<', $section->order)->orderByDesc('order')->first()
            : Section::where('order', '>', $section->order)->orderBy('order')->first();

        if ($neighbor) {
            DB::transaction(function () use ($section, $neighbor) {
                [$mine, $theirs] = [$section->order, $neighbor->order];
                $section->update(['order' => $theirs]);
                $neighbor->update(['order' => $mine]);
            });
        }

        return back();
    }

    /* ---------------- UNIT ---------------- */

    private function unitRules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'section_id' => ['required', 'exists:sections,id'],
            'icon' => ['nullable', Rule::in(self::ICONS)],
            'is_published' => ['required', 'boolean'],
        ];
    }

    public function storeUnit(Request $request)
    {
        $data = $request->validate($this->unitRules());

        // nomor urut baru selalu di akhir; urutan di dalam section diatur dengan tombol naik/turun
        Unit::forceCreate([
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'section_id' => $data['section_id'],
            'icon' => $data['icon'] ?? null,
            'is_published' => $data['is_published'],
            'order' => (Unit::max('order') ?? 0) + 1,
        ]);

        return back();
    }

    public function updateUnit(Request $request, Unit $unit)
    {
        $data = $request->validate($this->unitRules());

        $unit->forceFill([
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'section_id' => $data['section_id'],
            'icon' => $data['icon'] ?? null,
            'is_published' => $data['is_published'],
        ])->save();

        return back();
    }

    public function destroyUnit(Unit $unit)
    {
        // Menghapus unit ikut menghapus progres pemain, jadi hanya boleh kalau belum ada yang menyelesaikannya
        $done = DB::table('unit_user')->where('unit_id', $unit->id)->count();

        if ($done > 0) {
            return back()->withErrors([
                'content' => "Unit ini sudah diselesaikan {$done} pemain. Sembunyikan saja supaya progres mereka tidak hilang.",
            ]);
        }

        DB::transaction(function () use ($unit) {
            $unit->questions()->delete();
            $unit->delete();
        });

        return back();
    }

    public function togglePublish(Unit $unit)
    {
        $unit->forceFill(['is_published' => ! $unit->is_published])->save();

        return back();
    }

    public function moveUnit(Request $request, Unit $unit)
    {
        $request->validate(['direction' => ['required', Rule::in(['up', 'down'])]]);

        // tetangga = unit lain di section yang sama
        $siblings = Unit::query()->when(
            $unit->section_id === null,
            fn ($q) => $q->whereNull('section_id'),
            fn ($q) => $q->where('section_id', $unit->section_id)
        );

        $neighbor = $request->direction === 'up'
            ? (clone $siblings)->where('order', '<', $unit->order)->orderByDesc('order')->first()
            : (clone $siblings)->where('order', '>', $unit->order)->orderBy('order')->first();

        if ($neighbor) {
            DB::transaction(function () use ($unit, $neighbor) {
                [$mine, $theirs] = [$unit->order, $neighbor->order];
                $unit->forceFill(['order' => $theirs])->save();
                $neighbor->forceFill(['order' => $mine])->save();
            });
        }

        return back();
    }
}