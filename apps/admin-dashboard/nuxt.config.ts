export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    'nuxt-icon',
  ],
  runtimeConfig: {
    directusUrl: '',
    directusAdminToken: '',
    openaiApiKey: '',
    public: {
      directusUrl: '',
    }
  },
  routeRules: {
    '/api/**': { cache: false },
  },
  devtools: { enabled: true }
})
