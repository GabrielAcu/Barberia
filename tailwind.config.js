/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#d41132",
        "background-light": "#f8f6f6",
        "background-dark": "#181112",
        "urban-dark": "#120a0b",
        "charcoal": "#271c1d",
        "gold-accent": "#c5a059"
      },
      fontFamily: {
        "display": ["Be Vietnam Pro", "sans-serif"],
        "serif": ["Playfair Display", "serif"]
      },
    },
  },
  plugins: [],
}
