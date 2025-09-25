// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  plugins: ["~/plugins/axios.js"],
  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE_URL
      // apiBase: "https://attendance-back-5qwk.onrender.com/api",
    },
  },
  // Fix untuk FormData error
  build: {
    transpile: ["form-data", "@vuepic/vue-datepicker"],
  },
  imports: {
    dirs: [
      '~/composables',
    ]
  },
  compatibilityDate: "2025-05-15",
  devtools: {
    enabled: true,
  },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/google-fonts",
    "dayjs-nuxt",
    "nuxt-toast",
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
