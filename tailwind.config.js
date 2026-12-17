import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.jsx",
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ["Figtree", ...defaultTheme.fontFamily.sans],
            },
            colors: {
                // Palet Pastel & Purple Aesthetic TerraGo
                pastel: {
                    purple: "#E9D5FF", // Purple soft
                    deepPurple: "#7E22CE", // Aksesori/Tombol Purple
                    lavender: "#F3E8FF",
                    mint: "#D1FAE5", // Mint hijau soft
                    deepMint: "#059669",
                    pink: "#FCE7F3", // Soft rose / Y2K accent
                    bg: "#FAFAFC", // Background utama yang bersih
                },
            },
        },
    },

    plugins: [forms],
};
