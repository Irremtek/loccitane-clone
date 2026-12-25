import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}'
  ],
  theme: {
    extend: {
      colors: {
        provence: {
          gold: '#D4A017',
          'gold-dark': '#B5840E',
          cream: '#FAF8F5',
          sand: '#F2EDE4',
          ink: '#1C1C1C',
          muted: '#666666',
          border: '#E5E0D8',
          lavender: '#7B6D8D',
          almond: '#C8A98A'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 6px 24px rgba(28, 28, 28, 0.06)',
        drawer: '-12px 0 36px rgba(28, 28, 28, 0.14)'
      }
    }
  },
  plugins: []
} satisfies Config