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
            // Darkened from #756F6C so muted text passes 4.5:1 on every fill it sits on
            textMuted: "#6B6562",
            
            surface: "#fdfbf9",
            border: "#dcc9b0",
            // Deeper tan from the same family as "border", for form fields (3:1+ against their fill)
            fieldBorder: "#98815f",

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
          // CSS entrance animations for above-the-fold Hero content.
          // They run as soon as the page paints (no JavaScript needed),
          // so the browser can count the content as visible right away.
          fadeIn: {
            "0%": { opacity: "0" },
            "100%": { opacity: "1" },
          },
          fadeUp: {
            "0%": { opacity: "0", transform: "translateY(16px)" },
            "100%": { opacity: "1", transform: "translateY(0)" },
          },
        },
        animation: {
          marquee: "marquee 20s linear infinite",
          "fade-in": "fadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
          "fade-up": "fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both",
        }
    },
  },
  plugins: [],
}