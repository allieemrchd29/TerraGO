import React from "react";
import { Icon as Iconify } from "@iconify/react";

// id avatar -> nama ikon di set Streamline Emojis (CC BY 4.0).
// Id harus sama dengan daftar di app/Support/Avatars.php
const ICONS = {
    gajah: "elephant",
    harimau: "tiger-face",
    monyet: "monkey-face",
    kurakura: "turtle",
    buaya: "crocodile",
    kerbau: "water-buffalo",
    burung: "bird-1",
    lumba: "dolphin",
    paus: "spouting-whale",
    katak: "frog-face",
    kelinci: "rabbit-face",
    panda: "panda-face",
    koala: "koala",
    rubah: "fox-face-1",
    lebah: "honeybee",
};

// Kancil digambar sendiri karena tidak ada di library ikon mana pun
function Kancil({ size }) {
    return (
        <svg
            viewBox="0 0 100 100"
            width={size}
            height={size}
            aria-label="Kancil"
        >
            <ellipse
                cx="50"
                cy="94"
                rx="22"
                ry="3.6"
                fill="#000"
                opacity="0.12"
            />
            <g stroke="#4a3426" strokeWidth="2.4" strokeLinejoin="round">
                <path
                    d="M30 40C16 36 6 22 6 8C20 8 34 18 38 32Z"
                    fill="#c98f5a"
                />
                <path
                    d="M70 40C84 36 94 22 94 8C80 8 66 18 62 32Z"
                    fill="#c98f5a"
                />
            </g>
            <path
                d="M30 34C21 30 14 22 12 14C21 15 30 22 33 30Z"
                fill="#f4b6a6"
            />
            <path
                d="M70 34C79 30 86 22 88 14C79 15 70 22 67 30Z"
                fill="#f4b6a6"
            />
            <path
                d="M50 24C70 24 79 38 77 54C75 68 64 84 56 90C53 92 47 92 44 90C36 84 25 68 23 54C21 38 30 24 50 24Z"
                fill="#d9a066"
                stroke="#4a3426"
                strokeWidth="2.4"
                strokeLinejoin="round"
            />
            <path
                d="M50 25C64 25 72 31 75 40C64 36 36 36 25 40C28 31 36 25 50 25Z"
                fill="#b97d48"
                opacity="0.6"
            />
            <path
                d="M50 62C62 62 66 72 60 83C57 89 55 90 50 90C45 90 43 89 40 83C34 72 38 62 50 62Z"
                fill="#f6e3c4"
                stroke="#4a3426"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M27 58Q33 62 36 70"
                fill="none"
                stroke="#fff6e6"
                strokeWidth="3.2"
                strokeLinecap="round"
            />
            <path
                d="M73 58Q67 62 64 70"
                fill="none"
                stroke="#fff6e6"
                strokeWidth="3.2"
                strokeLinecap="round"
            />
            <ellipse cx="37" cy="50" rx="6.6" ry="8" fill="#2b1d16" />
            <ellipse cx="63" cy="50" rx="6.6" ry="8" fill="#2b1d16" />
            <circle cx="39.2" cy="47" r="2.6" fill="#fff" />
            <circle cx="65.2" cy="47" r="2.6" fill="#fff" />
            <circle cx="35.4" cy="53.4" r="1.2" fill="#fff" opacity="0.85" />
            <circle cx="61.4" cy="53.4" r="1.2" fill="#fff" opacity="0.85" />
            <ellipse
                cx="30"
                cy="62"
                rx="3.8"
                ry="2.4"
                fill="#f08a7a"
                opacity="0.55"
            />
            <ellipse
                cx="70"
                cy="62"
                rx="3.8"
                ry="2.4"
                fill="#f08a7a"
                opacity="0.55"
            />
            <ellipse cx="50" cy="80" rx="5" ry="3.4" fill="#3a271c" />
            <ellipse
                cx="48.6"
                cy="79"
                rx="1.6"
                ry="0.9"
                fill="#fff"
                opacity="0.5"
            />
            <path
                d="M50 83.4Q47 86.6 44 85.2M50 83.4Q53 86.6 56 85.2"
                fill="none"
                stroke="#4a3426"
                strokeWidth="1.8"
                strokeLinecap="round"
            />
            <path
                d="M45.5 85L45 89.5M54.5 85L55 89.5"
                stroke="#fffaf0"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

// Kalau belum memilih avatar, tampil huruf pertama nama
export default function Avatar({ id, name = "", size = 40, className = "" }) {
    const art = Math.round(size * 0.84);
    const known = id === "kancil" || !!ICONS[id];

    let content;
    if (id === "kancil") {
        content = <Kancil size={art} />;
    } else if (ICONS[id]) {
        content = (
            <Iconify
                icon={`streamline-emojis:${ICONS[id]}`}
                width={art}
                height={art}
            />
        );
    } else {
        content = (
            <span
                className="font-black uppercase text-white"
                style={{ fontSize: size * 0.45, lineHeight: 1 }}
            >
                {name.charAt(0)}
            </span>
        );
    }

    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center rounded-full ${
                known
                    ? "bg-emerald-50 ring-2 ring-emerald-200"
                    : "bg-emerald-500"
            } ${className}`}
            style={{ width: size, height: size }}
        >
            {content}
        </span>
    );
}
