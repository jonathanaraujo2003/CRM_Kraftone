/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vermelho: {
          600: '#c90f02',
          700: '#b50d01',
          800: '#a00c01',
        }
      }
    },
  },
  plugins: [],
}