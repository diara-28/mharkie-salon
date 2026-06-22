/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0A0A0F",
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8D49A",
          dark: "#9C7A2E",
        },
        blush: {
          DEFAULT: "#E8B4B8",
          dark: "#C48B90",
          light: "#F5D9DB",
        },
        ivory: "#FAF7F2",
        burgundy: "#2D1B2E",
        charcoal: "#1A1A24",
      },
      fontFamily: {
        display: ["Cormorant Garant", "serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}
