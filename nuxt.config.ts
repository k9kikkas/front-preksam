// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/scss/main.scss'],
  nitro: {
    prerender: {
      routes: ['/', '/programmid', '/detailleht', '/kontakt', '/piletid'],
    },
  },
  app: { head: { htmlAttrs: { lang: 'et' }, title: 'Cosmos Planetaarium' } }
})
