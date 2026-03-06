// https://nuxt.com/docs/api/configuration/nuxt-config
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
  nitro: {
    storage: {
      'uploads': {
        driver: 'fs',
        base: './public/uploads'
      }
    }
  },
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    '@nuxtjs/color-mode',
    '@primevue/nuxt-module',
    '@nuxthub/core'
  ],
  primevue: {
      options: {
        ripple: true,
        theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    cssLayer: false
                }
            }
      }
  },
  hub: {
    db: 'postgresql'
  },
  css: ['~/assets/scss/main.scss'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})