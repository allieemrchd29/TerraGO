<?php

namespace App\Support;

class Avatars
{
    // id => label. Id harus sama dengan yang ada di resources/js/Components/Avatar.jsx
    public const ALL = [
        'kancil' => 'Kancil',
        'gajah' => 'Gajah',
        'harimau' => 'Harimau',
        'monyet' => 'Monyet',
        'kurakura' => 'Kura-kura',
        'buaya' => 'Buaya',
        'kerbau' => 'Kerbau',
        'burung' => 'Burung',
        'lumba' => 'Lumba-lumba',
        'paus' => 'Paus',
        'katak' => 'Katak',
        'kelinci' => 'Kelinci',
        'panda' => 'Panda',
        'koala' => 'Koala',
        'rubah' => 'Rubah',
        'lebah' => 'Lebah',
    ];

    public static function ids(): array
    {
        return array_keys(self::ALL);
    }
}