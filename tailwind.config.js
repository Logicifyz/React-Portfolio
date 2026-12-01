/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  // Only apply hover: styles on devices that can actually hover (no sticky hover on tap)
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}