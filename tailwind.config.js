/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fefdf8',
          100: '#fdf9ed',
          200: '#faf0d5',
          300: '#f5e3b8',
        },
        warm: {
          100: '#f9f3e8',
          200: '#f0e4d0',
          300: '#e5d3b3',
          400: '#d4b896',
          500: '#b89670',
        },
        gold: {
          400: '#c9952e',
          500: '#b58425',
          600: '#9a6f1e',
        },
        crimson: {
          500: '#c23b3b',
          600: '#a83232',
        },
        sage: {
          600: '#5c7a5e',
          700: '#4a6349',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif KR"', 'serif'],
        sans: ['"Gothic A1"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
