/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2563eb",
          dark: "#1d4ed8",
          light: "#b5d5ff",
          soft: "#eff6ff",
        },
      },
      fontFamily: {
        heading: ["Ubuntu", "sans-serif"],
        body: ["Ubuntu", "sans-serif"],
      },
    },
  },
  plugins: [],
};
