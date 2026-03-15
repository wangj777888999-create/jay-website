import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ssr: true,
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  typescript: {
    strict: true,
    typeCheck: false
  },
  app: {
    head: {
      titleTemplate: '%s · Personal Site',
      htmlAttrs: {
        lang: 'zh-CN'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            '个人网站，用于展示前端开发、Python 与数据分析能力的复合型开发者的项目与经历。'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: '个人网站 · Portfolio' },
        {
          property: 'og:description',
          content:
            '具备前端开发、Python 与数据分析能力的复合型开发者，关注产品体验、业务分析与技术落地。'
        }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },
  tailwindcss: {
    cssPath: '~/assets/css/main.css'
  },
  runtimeConfig: {
    public: {
      siteName: 'Personal Site'
    }
  }
})

