/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F2540",
        teal: {
          DEFAULT: "#0F766E",
          light: "#14B8A6",
          dark: "#115E59",
        },
        coral: "#F97316",
        paper: "#F1F5F4",
        surface: "#FFFFFF",
      },
      fontFamily: {
        display: ["'Sora'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
