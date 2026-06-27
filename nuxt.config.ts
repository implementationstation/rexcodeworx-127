// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module'],

  app: {
    head: {
      titleTemplate: '%s - Rex CodeWorx',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
    },  
  },

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'light',
      },
    }
  },
})