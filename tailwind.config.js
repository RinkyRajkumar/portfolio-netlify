/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        light: {
          background: "#FFFFFF",
          text: "#1f2937",
          primary: "#4f46e5",
          card: "#f3f4f6",
        },
        dark: {
          background: "#111827",
          text: "#f3f4f6",
          primary: "#6366f1",
          card: "#1f2937",
        },
      },
    },
  },
  plugins: [],
};