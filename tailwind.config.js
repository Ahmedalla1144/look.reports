import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.tsx",
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ["Figtree", ...defaultTheme.fontFamily.sans],
            },
            animation: {
                "custom-bounce": "bounce 2s infinite",
                "custom-pulse": "custom-pulse 2s infinite",
                "custom-pulse-reports": "custom-pulse-reports 3s 5",
                "custom-show": "show 1.5s 1",
            },
            keyframes: {
                "custom-pulse": {
                    "0%, 100%": {
                        opacity: "1",
                        color: "#F87171",
                    },
                    "50%": {
                        opacity: "0.5",
                        color: "#FBBF24",
                    },
                },

                "custom-pulse-reports": {
                    "0%, 100%": {
                        opacity: "1",
                        color: "#0051ef",
                    },
                    "50%": {
                        opacity: "0.5",
                        color: "white",
                    },
                    "25%, 75%": {
                        color: "#FBBF24",
                    },
                },

                show: {
                    "0%": {
                        transform: "translateY(100vh)",
                        opacity: "0",
                    },
                    "100%": {
                        transform: "translateY(0)",
                        opacity: "1",
                    },
                },
            },
        },
    },

    plugins: [forms],
};
