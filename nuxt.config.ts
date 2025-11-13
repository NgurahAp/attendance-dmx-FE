// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    plugins: ['~/plugins/axios.js'],
    runtimeConfig: {
        public: {
            apiBase: process.env.API_BASE_URL,
            apiAssetsUrl: process.env.API_ASSETS_URL 
        // apiBase: "https://attendance-back-bf8x.onrender.com/api"
        }
    },
    // Fix untuk FormData error
    build: {
        transpile: ['form-data', '@vuepic/vue-datepicker']
    },
    compatibilityDate: "2025-05-15",
    devtools: {
        enabled: true,
    },
    modules: ["@nuxtjs/tailwindcss", "@nuxtjs/google-fonts", "dayjs-nuxt", "nuxt-toast"],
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
    vite: {
        server: {
            allowedHosts: ['dreampeople.id']
        },
    },
    nitro: {
        devProxy: {
            '/uploads': {
                target: 'http://13.215.127.11:5005',
                changeOrigin: true,
            },
        },
    },
});
