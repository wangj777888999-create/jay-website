import type { Config } from 'tailwindcss'

export default {
  content: [
    './app.vue',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#f5f5f7',
        surface: '#ffffff',
        primary: {
          DEFAULT: '#2563eb',
          hover: '#1d4ed8'
        },
        text: {
          primary: '#111827',
          secondary: '#4b5563'
        },
        border: '#e5e7eb'
      },
      borderRadius: {
        card: '1rem'
      },
      boxShadow: {
        card: '0 10px 30px rgba(15, 23, 42, 0.04)'
      }
    }
  },
  plugins: []
} satisfies Config

