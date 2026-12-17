<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\Tree;
use App\Models\Unit;
use App\Models\User;
use App\Models\UserTree;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminDashboardController extends Controller
{
    public function __invoke()
    {
        $recentUsers = User::where('role', User::ROLE_USER)
            ->latest()
            ->take(6)
            ->get(['id', 'name', 'email', 'avatar', 'created_at'])
            ->map(fn ($u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'avatar' => $u->avatar,
                'joined' => $u->created_at->locale('id')->diffForHumans(),
            ]);

        return Inertia::render('Admin/Ringkasan', [
            'stats' => [
                'players' => User::where('role', User::ROLE_USER)->count(),
                'admins' => User::where('role', User::ROLE_ADMIN)->count(),
                'units' => Unit::count(),
                'questions' => Question::count(),
                'tree_types' => Tree::count(),
                'trees_planted' => UserTree::count(),
                'unit_completions' => DB::table('unit_user')->count(),
            ],
            'recentUsers' => $recentUsers,
        ]);
    }
}