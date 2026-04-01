// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // SSR disabled - SPA mode for admin panel
  ssr: false,

  // Development server settings
  devServer: {
    port: 3001,
  },

  // Vite config for Laravel integration
  vite: {
    server: {
      hmr: {
        protocol: 'ws',
        host: 'localhost',
      },
    },
  },

  // Runtime config - Laravel API URL
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:8000',
    },
  },

  // App configuration
  app: {
    head: {
      title: 'ShopVibe - Modern E-Commerce',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Modern E-Commerce Platform - Shop the latest trends' },
      ],
      link: [
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css' },
      ],
    },
  },

  // CSS
  css: ['~/assets/css/styles.css'],

  // Modules
  modules: [],
})
