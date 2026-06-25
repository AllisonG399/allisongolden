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
            textMuted: "#756F6C",
            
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
        },
        boxShadow: {
            highlightGlow: "0 4px 25px rgba(181, 177, 143, 0.8)",
            
        },
        keyframes: {
          marquee: {
            "0%": { transform: "translate3d(-50%, 0, 0)" },
            "100%": { transform: "translate3d(0%, 0, 0)" },
          },
        },
        animation: {
          marquee: "marquee 20s linear infinite",
        } 
    },
  },
  plugins: [],
}