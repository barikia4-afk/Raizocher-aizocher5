/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        raizocher: {
          dark: "#0b0f19",
          card: "rgba(18, 24, 38, 0.75)",
          accent: "#10b981",
          rose: "#f43f5e",
        }
      }
    },
  },
  plugins: [],
}
