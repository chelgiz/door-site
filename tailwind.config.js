/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F6F6F3',
        surface: '#FFFFFF',
        primary: '#111111',
        secondary: '#5F6368',
        metal: '#A7AAAC',
        dark: '#1A1C1D',
        accent: '#D9482B',
        'accent-hover': '#B93822',
        border: '#E2E3E1',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        h1: ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', fontWeight: '700' }],
        h2: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.1', fontWeight: '700' }],
        h3: ['clamp(1.5rem, 2vw, 1.875rem)', { lineHeight: '1.2', fontWeight: '600' }],
        body: ['1.125rem', { lineHeight: '1.6' }],
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      }
    },
  },
  plugins: [],
}
