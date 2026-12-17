<?php

namespace App\Http\Controllers;

use App\Models\Unit;
use App\Models\UserTree;
use App\Services\LeaderboardService;
use App\Support\Avatars;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProfileOverviewController extends Controller
{
    public function __invoke(Request $request, LeaderboardService $leaderboard)
    {
        $user = $request->user();

        $totalUnits = Unit::count();
        $completedUnits = $user->completedUnits()->count();

        $myTrees = UserTree::with('tree')->where('user_id', $user->id)->get();
        $activeTrees = $myTrees->filter(fn ($ut) => in_array($ut->currentStatus(), ['growing', 'mature']));
        $matureCount = $myTrees->filter(fn ($ut) => $ut->currentStatus() === 'mature')->count();
        $bestStreak = $activeTrees->max('watering_streak') ?? 0;
        $carbon = round($activeTrees->sum(fn ($ut) => $ut->tree?->carbon_absorption_rate ?? 0), 2);
        $rank = $leaderboard->ranking()->firstWhere('id', $user->id)['rank'] ?? null;

        // Achievement dihitung langsung dari datamu. 'icon' = nama ikon di Components/Icon.jsx
        $achievements = collect([
            ['icon' => 'seedling', 'title' => 'Langkah Pertama', 'desc' => 'Selesaikan 1 unit kuis', 'value' => $completedUnits, 'target' => 1],
            ['icon' => 'books', 'title' => 'Pelajar Hijau', 'desc' => 'Selesaikan 5 unit kuis', 'value' => $completedUnits, 'target' => 5],
            ['icon' => 'potted-plant', 'title' => 'Petani Bibit', 'desc' => 'Beli bibit pohon pertamamu', 'value' => $myTrees->count(), 'target' => 1],
            ['icon' => 'deciduous-tree', 'title' => 'Hutan Mini', 'desc' => 'Punya 3 pohon aktif', 'value' => $activeTrees->count(), 'target' => 3],
            ['icon' => 'evergreen-tree', 'title' => 'Pohon Dewasa', 'desc' => 'Rawat satu pohon sampai dewasa', 'value' => $matureCount, 'target' => 1],
            ['icon' => 'droplet', 'title' => 'Rajin Menyiram', 'desc' => 'Streak siram 3 hari', 'value' => $bestStreak, 'target' => 3],
            ['icon' => 'dashing-away', 'title' => 'Penjaga Karbon', 'desc' => 'Serapan aktif 50 kg CO₂/tahun', 'value' => $carbon, 'target' => 50],
            ['icon' => 'star', 'title' => 'Kolektor XP', 'desc' => 'Kumpulkan 100 XP', 'value' => $user->xp, 'target' => 100],
        ])->map(fn ($a) => $a + ['earned' => $a['value'] >= $a['target']]);

        return Inertia::render('Profile/Show', [
            'profile' => [
                'name' => $user->name,
                'avatar' => $user->avatar,
                'joined' => $user->created_at->locale('id')->translatedFormat('F Y'),
            ],
            'avatars' => collect(Avatars::ALL)
                ->map(fn ($label, $id) => ['id' => $id, 'label' => $label])
                ->values(),
            'stats' => [
                'coins' => $user->terra_coins,
                'xp' => $user->xp,
                'completedUnits' => $completedUnits,
                'totalUnits' => $totalUnits,
                'activeTrees' => $activeTrees->count(),
                'carbon' => $carbon,
                'rank' => $rank,
            ],
            'achievements' => $achievements->values(),
        ]);
    }

    // Simpan avatar pilihan user
    public function updateAvatar(Request $request)
    {
        $request->validate([
            'avatar' => ['required', Rule::in(Avatars::ids())],
        ]);

        $user = $request->user();
        $user->avatar = $request->avatar;
        $user->save();

        return back();
    }
}