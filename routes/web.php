<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\GardenController;
use App\Http\Controllers\LeaderboardController;
use App\Models\Unit;
use App\Models\UserTree;
use App\Http\Controllers\ProfileOverviewController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Middleware\EnsureUserIsAdmin;
use App\Http\Controllers\Admin\ContentController;
use App\Http\Controllers\Admin\QuestionController;
use App\Http\Controllers\Admin\TreeController;
use App\Models\Section;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function (Request $request) {
    $user = $request->user();

    if ($user->isAdmin() && ! $request->boolean('lihat')) {
    return redirect()->route('admin.content.index');
    }
    // Section dan unit dari database (hanya yang ditampilkan), urut sesuai pengaturan admin
    $sections = Section::where('is_published', true)
        ->orderBy('order')
        ->with(['units' => fn ($q) => $q->where('is_published', true)])
        ->get()
        ->map(fn ($s) => [
            'id' => $s->id,
            'title' => $s->title,
            'description' => $s->description,
            'theme' => $s->theme,
            'wallpaper_url' => $s->wallpaper_path ? '/'.$s->wallpaper_path : null,
            'units' => $s->units->map(fn ($u) => [
                'id' => $u->id,
                'title' => $u->title,
                'order' => $u->order,
                'icon' => $u->icon,
            ])->values(),
        ])->values();

    $activeTrees = UserTree::with('tree')
        ->where('user_id', $user->id)
        ->get()
        ->filter(fn ($ut) => in_array($ut->currentStatus(), ['growing', 'mature']));

    $totalCarbon = $activeTrees->sum(fn ($ut) => $ut->tree?->carbon_absorption_rate ?? 0);

    return Inertia::render('Dashboard', [
        'sections' => $sections,
        'completedUnitIds' => $user->completedUnits()->pluck('units.id'),
        'stats' => [
            'coins' => $user->terra_coins,
            'xp' => $user->xp,
            'treeCount' => $activeTrees->count(),
            'activeCarbon' => round($totalCarbon, 2),
        ],
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
Route::middleware(['auth', 'verified'])->group(function () {
    // ... route kuis sebelumnya ...
    Route::get('/quiz', [QuizController::class, 'index'])->name('quiz.index');
    Route::get('/api/quiz/{unitId}', [QuizController::class, 'getQuestions']);
    Route::post('/quiz/finish', [QuizController::class, 'finishQuiz'])->name('quiz.finish');
    // Route Kebun Virtual & Toko
    Route::get('/garden', [GardenController::class, 'index'])->name('garden.index');
    Route::post('/garden/buy', [GardenController::class, 'buyTree'])->name('garden.buy');
    Route::post('/garden/water/{userTreeId}', [GardenController::class, 'waterTree'])->name('garden.water');
    // Route Papan Peringkat (Leaderboard)
    Route::get('/leaderboard', [LeaderboardController::class, 'index'])->name('leaderboard.index');

    Route::get('/profil', ProfileOverviewController::class)->name('profile.show');
    Route::get('/quiz/{unit}', [QuizController::class, 'show'])->name('quiz.show');

    Route::patch('/profil/avatar', [ProfileOverviewController::class, 'updateAvatar'])->name('profile.avatar');
    
});

Route::middleware(['auth', 'verified', EnsureUserIsAdmin::class])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/', AdminDashboardController::class)->name('dashboard');
        Route::redirect('/konten', '/admin/content');

        // Konten pembelajaran
        Route::get('/content', [ContentController::class, 'index'])->name('content.index');
        Route::post('/sections', [ContentController::class, 'storeSection'])->name('sections.store');
        Route::put('/sections/{section}', [ContentController::class, 'updateSection'])->name('sections.update');
        Route::delete('/sections/{section}', [ContentController::class, 'destroySection'])->name('sections.destroy');
        Route::post('/sections/{section}/move', [ContentController::class, 'moveSection'])->name('sections.move');
        Route::post('/units', [ContentController::class, 'storeUnit'])->name('units.store');
        Route::put('/units/{unit}', [ContentController::class, 'updateUnit'])->name('units.update');
        Route::delete('/units/{unit}', [ContentController::class, 'destroyUnit'])->name('units.destroy');
        Route::post('/units/{unit}/move', [ContentController::class, 'moveUnit'])->name('units.move');
        Route::patch('/units/{unit}/publish', [ContentController::class, 'togglePublish'])->name('units.publish');

        // Soal
        Route::get('/units/{unit}/questions', [QuestionController::class, 'index'])->name('questions.index');
        Route::post('/units/{unit}/questions', [QuestionController::class, 'store'])->name('questions.store');
        Route::put('/questions/{question}', [QuestionController::class, 'update'])->name('questions.update');
        Route::delete('/questions/{question}', [QuestionController::class, 'destroy'])->name('questions.destroy');

        // Katalog pohon
        Route::get('/trees', [TreeController::class, 'index'])->name('trees.index');
        Route::post('/trees', [TreeController::class, 'store'])->name('trees.store');
        Route::put('/trees/{tree}', [TreeController::class, 'update'])->name('trees.update');
        Route::delete('/trees/{tree}', [TreeController::class, 'destroy'])->name('trees.destroy');
        Route::patch('/trees/{tree}/active', [TreeController::class, 'toggleActive'])->name('trees.active');
    });
require __DIR__.'/auth.php';
