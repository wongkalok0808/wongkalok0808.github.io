/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fef5f2",
        "cream-dark": "#f3e0d5",
        sand: "#e5d6c8",
        brown: {
          DEFAULT: "#8d6b56",
          dark: "#6f5241",
          deep: "#2c221c",
          muted: "#8a7466",
          soft: "#c4a794",
        },
        surface: "#fdf7f3",
        border: "#e8ddd3",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Outfit"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 40px rgba(80, 52, 36, 0.07)",
        softer: "0 8px 24px rgba(80, 52, 36, 0.05)",
      },
    },
  },
  plugins: [],
};
