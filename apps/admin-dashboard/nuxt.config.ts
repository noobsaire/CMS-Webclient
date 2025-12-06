export default defineNuxtConfig({
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt", "@nuxt/icon"],
  runtimeConfig: {
    directusUrl: "",
    directusAdminToken: "",
    openaiApiKey: "",
    public: {
      directusUrl: "",
    },
  },
  routeRules: {
    "/api/**": { cache: false },
  },
  devtools: { enabled: true },
  compatibilityDate: "2025-12-06",
  vite: {
    server: {
      hmr: {
        port: 24680, // Changed to avoid conflict
      },
    },
  },
});
