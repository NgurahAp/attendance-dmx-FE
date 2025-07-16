// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-05-15",
    devtools: {
        enabled: false,
    },
    modules: [
        "@nuxtjs/tailwindcss",
        "@nuxtjs/google-fonts",
    ],
    tailwindcss: {
        cssPath: ["~/assets/css/main.css", { injectPosition: "first" }],
    },
    googleFonts: {
        display: "swap",
        families: {
            "Radio Canada": {
                wght: [100, 200, 300, 400, 500, 600, 700, 800, 900],
                ital: [100, 200, 300, 400, 500, 600, 700, 800, 900],
            },
        },
    },
});
