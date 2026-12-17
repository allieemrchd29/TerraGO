<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Akun admin hanya untuk memantau. Halaman kuis dan kebun (termasuk aksi beli, siram, dan klaim hadiah)
// ditutup untuk admin supaya koin, XP, dan pohon admin tidak ikut tercampur di data pemain.
class BlockAdminFromGame
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && $user->isAdmin() && $request->routeIs('quiz.*', 'garden.*')) {
            return redirect()->route('admin.content.index');
        }

        return $next($request);
    }
}