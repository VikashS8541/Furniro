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
        primary: "#b88e2f",
        "primary-hover": "#997524",
        heading: "#333333",
        body: "#666666",
        muted: "#898989",
        dark: "#000000",
        cream: "#fff3e3",
        light: "#f4f5f7",
        border: "#d9d9d9",
        success: "#2ec1ac",
        sale: "#e97171",
        inspiration: "#FCF8F3",
      },

      maxWidth: {
        site: "1240px",
      },
    },
  },

  plugins: [],
};