/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        agrogreen: {
          50: '#f2f8f4',
          100: '#e1f0e6',
          200: '#c5e2cf',
          300: '#9bccaE',
          400: '#6bae8a',
          500: '#388e3c',
          600: '#2e7d32',
          700: '#236527',
          800: '#1b4d1f',
          900: '#143d18',
          950: '#0a230d',
        },
        earth: {
          50: '#faf6f0',
          100: '#f3ece0',
          200: '#e6d6be',
          300: '#d5bd98',
          400: '#c3a172',
          500: '#b58a55',
          600: '#9d6f44',
          700: '#7e5438',
          800: '#674431',
          900: '#55392b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
