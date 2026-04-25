/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
        colors: {
            background: "#f9f5f1",
            primaryText: "#413933",
            textMuted: "#7a7470",
            
            surface: "#fdfbf9",
            border: "#dcc9b0",

            highlight: "#743014",
            hover: "#b5b18f",
            cardDark: "#442d1c",
            accent: "#4c4c34"

        },
        fontFamily: {
            heading1: ["Raleway", "sans-serif"],
            heading2: ["Caudex", "serif"],
            body: ["Hind Vadodara", "sans-serif"]
        }
    },
  },
  plugins: [],
}