<?php

namespace App\Services;

use App\Models\User;
use App\Models\UserTree;
use Illuminate\Support\Collection;

class LeaderboardService
{
    private ?Collection $rows = null;

    // Data tiap pemain, dihitung sekali per request
    private function rows(): Collection
    {
        // Hanya pohon yang masih hidup (tumbuh/dewasa)
        $activeTrees = UserTree::with('tree')
            ->get()
            ->filter(fn ($ut) => in_array($ut->currentStatus(), ['growing', 'mature']))
            ->groupBy('user_id');

        return $this->rows ??= User::where('role', 'user')->select('id', 'name', 'xp', 'avatar')
            ->get()
            ->map(function ($u) use ($activeTrees) {
                $mine = $activeTrees->get($u->id, collect());

                return [
                    'id' => $u->id,
                    'name' => $u->name,
                    'avatar' => $u->avatar,
                    'xp' => $u->xp,
                    'tree_count' => $mine->count(),
                    'carbon' => round($mine->sum(fn ($ut) => $ut->tree?->carbon_absorption_rate ?? 0), 2),
                ];
            });
    }

    // $by: 'carbon' (default) atau 'trees'
    public function ranking(string $by = 'carbon'): Collection
    {
        $order = match ($by) {
            'trees' => [['tree_count', 'desc'], ['carbon', 'desc'], ['xp', 'desc'], ['name', 'asc']],
            default => [['carbon', 'desc'], ['tree_count', 'desc'], ['xp', 'desc'], ['name', 'asc']],
        };

        return $this->rows()
            ->sortBy($order)
            ->values()
            ->map(fn ($row, $i) => $row + ['rank' => $i + 1]);
    }
}