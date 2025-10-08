/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        peach: "#F4D9C6",
        bluegray: "#C5D5D8",
        ivory: "#FFF9F0",
        darkText: "#3A3A3A",
        lightText: "#7D7D7D",
      },
    },
  },
  plugins: [],
};
