/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      colors: {
        brand: {
          red: "#b90300",
          redDark: "#bf0300",
          navy: "#0B2C3F",
          bg: "#f3f2f7",
        },
      },
    },
  },
  plugins: [],
};
