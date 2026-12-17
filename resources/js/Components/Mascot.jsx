import React, { useState } from "react";
import Icon from "@/Components/Icon";

// Ekspresi yang tersedia. Gambarnya ada di public/images/mascot/mascot-<nama>.png
export const EXPRESSIONS = [
    "happy",
    "surprised",
    "wink",
    "youcandoit",
    "hmm",
    "sad",
    "sleepy",
    "letsgogreen",
];

// Gerakan "bernapas" pelan. Otomatis mati bagi yang mengaktifkan "kurangi gerakan" di perangkatnya.
const CSS = `
@keyframes tg-mascot-bob{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-4px) rotate(1deg)}}
.tg-mascot-bob{animation:tg-mascot-bob 3.8s ease-in-out infinite;transform-origin:50% 100%}
@media (prefers-reduced-motion: reduce){.tg-mascot-bob{animation:none}}
`;

// Satu maskot dengan satu ekspresi. size = tinggi dalam piksel.
export default function Mascot({
    expression = "happy",
    size = 96,
    animate = true,
    flip = false,
    className = "",
}) {
    const [failed, setFailed] = useState(false);
    const name = EXPRESSIONS.includes(expression) ? expression : "happy";

    // kalau file gambar belum ada, tampil ikon tunas supaya halaman tidak berlubang
    if (failed)
        return (
            <Icon
                name="seedling"
                size={Math.round(size * 0.6)}
                className={className}
            />
        );

    return (
        <span
            className={`inline-block ${className}`}
            style={{ transform: flip ? "scaleX(-1)" : undefined }}
        >
            <style>{CSS}</style>
            <img
                key={name}
                src={`/images/mascot/mascot-${name}.png`}
                alt="Maskot TerraGo"
                draggable={false}
                onError={() => setFailed(true)}
                style={{ height: size, width: "auto" }}
                className={`select-none object-contain ${animate ? "tg-mascot-bob" : ""}`}
            />
        </span>
    );
}

// Maskot dengan gelembung ucapan. side = di sisi mana gelembung berada.
export function MascotSay({
    expression = "happy",
    size = 88,
    side = "right",
    children,
    className = "",
    bubbleClassName = "max-w-[220px]",
    onMascotClick,
}) {
    return (
        <div
            className={`flex items-end gap-1 ${side === "left" ? "flex-row-reverse" : ""} ${className}`}
        >
            <button
                type="button"
                onClick={onMascotClick}
                disabled={!onMascotClick}
                aria-label="Maskot TerraGo"
                className="pointer-events-auto shrink-0 self-end"
            >
                <Mascot expression={expression} size={size} />
            </button>

            {children && (
                <div
                    className={`relative mb-6 rounded-2xl border-2 border-[#e6d5b0] bg-[#fffaf0] px-3 py-2 text-sm font-semibold leading-snug text-[#5b4636] shadow-md ${bubbleClassName}`}
                >
                    {children}
                    <span
                        className={`absolute bottom-3 h-3 w-3 rotate-45 bg-[#fffaf0] border-[#e6d5b0] ${
                            side === "right"
                                ? "-left-[7px] border-b-2 border-l-2"
                                : "-right-[7px] border-r-2 border-t-2"
                        }`}
                    />
                </div>
            )}
        </div>
    );
}
