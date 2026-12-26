import { resolve } from 'node:path'

// Nuxt 3 configuration
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  // Global stylesheet with design system tokens and responsive rules
  css: ['~/assets/css/main.css'],

  // Set this to a PHP API URL when the API server is available.
  runtimeConfig: {
    public: {
      portfolioApiUrl: ''
    }
  },

  vite: {
    resolve: {
      alias: {
        '#app-manifest': resolve('.nuxt/manifest/meta/dev.json')
      }
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Chepher John Peling | Portfolio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Minimalist, responsive developer e-portfolio built with Nuxt 3 and PHP.'
        }
      ],
      link: [
        // Google Fonts: Poppins (headings) and Inter (body) per design system
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap'
        }
      ]
    }
  }
})
