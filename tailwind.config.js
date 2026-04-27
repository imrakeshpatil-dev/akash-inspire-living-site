/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F7F4",
        charcoal: "#1C1C1C",
        gold: "#C6A96B",
        beige: "#E8DFC9",
        forest: "#1F3D2B"
      },
      boxShadow: {
        luxe: "0 12px 34px rgba(0, 0, 0, 0.08)"
      },
      fontFamily: {
        sans: ["Satoshi", "Inter", "Avenir Next", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};
