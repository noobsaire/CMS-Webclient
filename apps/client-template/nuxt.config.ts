export default defineNuxtConfig({
  modules: ["@nuxtjs/tailwindcss"],
  runtimeConfig: {
    public: {
      directusUrl: "",
    },
  },
  routeRules: {
    "/": { prerender: true },
    "/**": { isr: 3600 },
  },
  devtools: { enabled: true },
  compatibilityDate: "2025-12-06",
});
