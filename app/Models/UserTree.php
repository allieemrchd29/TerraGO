<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserTree extends Model
{
    use HasFactory;

    // Berapa hari berturut-turut disiram sampai pohon dewasa
    public const MATURE_AT = 5;

    protected $guarded = [];

    protected $casts = [
        'last_watered_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function tree()
    {
        return $this->belongsTo(Tree::class);
    }

    // Berapa hari (tanggal kalender) sejak terakhir disiram; null kalau belum pernah
    public function daysSinceWatered(): ?int
    {
        if (!$this->last_watered_at) {
            return null;
        }

        return (int) $this->last_watered_at->copy()->startOfDay()
            ->diffInDays(now()->startOfDay(), true);
    }

    // Status sebenarnya, dihitung dari kapan terakhir disiram.
    // Pakai ini di mana pun status pohon dibutuhkan (kebun, dashboard, leaderboard).
    public function currentStatus(): string
    {
        $days = $this->daysSinceWatered();

        if ($days !== null) {
            if ($days >= 6) return 'dead';
            if ($days >= 3) return 'wilted';
        }

        return $this->watering_streak >= self::MATURE_AT ? 'mature' : 'growing';
    }
}