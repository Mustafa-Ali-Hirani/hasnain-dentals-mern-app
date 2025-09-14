/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  // 👇 THIS IS THE SECTION TO ADD/EDIT
  plugins: [require("@tailwindcss/aspect-ratio")],
};
