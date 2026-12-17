import React from "react";
import { Icon as Iconify } from "@iconify/react";

// Satu pintu untuk semua ikon di TerraGo.
//   <Icon name="coin" />         -> ilustrasi berwarna (set Fluent Emoji)
//   <Icon name="ui:log-out" />   -> ikon garis untuk tombol/aksi (set Lucide)
export default function Icon({ name, size = 24, className = "", style }) {
    const icon = name.startsWith("ui:")
        ? `lucide:${name.slice(3)}`
        : `fluent-emoji:${name}`;

    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center ${className}`}
            style={{ width: size, height: size, ...style }}
        >
            <Iconify icon={icon} width={size} height={size} />
        </span>
    );
}
