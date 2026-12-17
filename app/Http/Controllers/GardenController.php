<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Tree;
use App\Models\User;
use App\Models\UserTree;
use Inertia\Inertia;

class GardenController extends Controller
{
    // Tampilkan halaman Kebun Virtual & Toko Pohon
    public function index(Request $request)
    {
        $user = $request->user();

        // Katalog dari termurah: makin mahal bibitnya, makin besar serapan karbonnya
        $shopTrees = Tree::where('is_active', true)->orderBy('price_coins')->get();

        $myTrees = UserTree::with('tree')
            ->where('user_id', $user->id)
            ->orderBy('id')
            ->get()
            ->map(function ($ut) {
                $ut->status = $ut->currentStatus();
                $ut->watered_today = (bool) $ut->last_watered_at?->isToday();
                return $ut;
            });

        return Inertia::render('Garden/Index', [
            'shopTrees' => $shopTrees,
            'myTrees' => $myTrees,
            'userCoins' => $user->terra_coins,
            'matureAt' => UserTree::MATURE_AT,
        ]);
    }

    // Beli bibit pakai Terra Coins
    public function buyTree(Request $request)
    {
        $request->validate([
            'tree_id' => 'required|exists:trees,id',
        ]);

        $tree = Tree::where('is_active', true)->findOrFail($request->tree_id);
        $userId = $request->user()->id;

        $bought = DB::transaction(function () use ($userId, $tree) {
            // Potong koin hanya kalau saldo cukup (satu query, aman dari klik ganda)
            $paid = User::where('id', $userId)
                ->where('terra_coins', '>=', $tree->price_coins)
                ->decrement('terra_coins', $tree->price_coins);

            if (!$paid) {
                return false;
            }

            UserTree::create([
                'user_id' => $userId,
                'tree_id' => $tree->id,
                'status' => 'growing',
                'watering_streak' => 1,
                'last_watered_at' => now(),
            ]);

            return true;
        });

        if (!$bought) {
            return back()->withErrors(['garden' => 'Koin kamu tidak cukup untuk membeli pohon ini!']);
        }

        return back()->with('message', 'Berhasil membeli bibit ' . $tree->name . '!');
    }

    // Siram pohon: maksimal sekali sehari
    public function waterTree(Request $request, $userTreeId)
    {
        $userTree = UserTree::where('id', $userTreeId)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if ($userTree->currentStatus() === 'dead') {
            return back()->withErrors(['garden' => 'Pohon ini sudah mati dan tidak bisa disiram lagi.']);
        }

        $days = $userTree->daysSinceWatered();

        if ($days === 0) {
            return back()->withErrors(['garden' => 'Pohon ini sudah disiram hari ini. Kembali lagi besok!']);
        }

        // Streak lanjut kalau pohon masih sehat; kalau sempat layu (3+ hari), mulai lagi dari 1
        $userTree->watering_streak = ($days !== null && $days < 3)
            ? $userTree->watering_streak + 1
            : 1;
        $userTree->last_watered_at = now();
        $userTree->status = $userTree->watering_streak >= UserTree::MATURE_AT ? 'mature' : 'growing';
        $userTree->save();

        return back()->with('message', 'Pohon berhasil disiram! Streak bertambah.');
    }
}