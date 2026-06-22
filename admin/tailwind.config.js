/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdfaee',
          100: '#faf2d0',
          200: '#f5e39e',
          300: '#eecf5c',
          400: '#e9bf2e',
          500: '#d4a017',
          600: '#b87d11',
          700: '#935d12',
          800: '#794a17',
          900: '#663e18',
        },
        navy: {
          950: '#0a0f1e',
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
        },
      },
    },
  },
  plugins: [],
}
