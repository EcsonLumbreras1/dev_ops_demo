import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ssr: true,
  nitro: { preset: process.env.NITRO_PRESET || undefined },
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:3001'
      //       ^^^^^^ usa apiUrl (camelCase), igual que en index.vue
    }
  }
})
