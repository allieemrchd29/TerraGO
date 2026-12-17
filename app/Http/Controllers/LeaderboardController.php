<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\LeaderboardService;
use Inertia\Inertia;

class LeaderboardController extends Controller
{
    public function index(Request $request, LeaderboardService $service)
    {
        $meId = $request->user()->id;
        $boards = [];

        foreach (['carbon', 'trees'] as $metric) {
            $ranked = $service->ranking($metric);
            $me = $ranked->firstWhere('id', $meId);
            $rank = $me['rank'] ?? null;

            $boards[$metric] = [
                'leaders' => $ranked->take(20)->values(),
                'me' => $me,
                'total' => $ranked->count(),
                // dua peringkat di atas dan di bawahmu
                'around' => $rank
                    ? $ranked->filter(fn ($r) => abs($r['rank'] - $rank) <= 2)->values()
                    : collect(),
            ];
        }

        return Inertia::render('Leaderboard/Index', ['boards' => $boards]);
    }
}