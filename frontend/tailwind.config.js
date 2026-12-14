/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Archivo","system-ui","sans-serif"], mono: ["JetBrains Mono","monospace"] },
      colors: {
        bg: "#FFF1E5",
        card: "#FFF9F2",
        surf: "#F7E8D8",
        border: "rgba(26,23,20,0.13)",
        primary: "#0F5499",
        signal: { 200: "#BFD4E8", 300: "#8FB4D6", 400: "#4A86BC", 500: "#0F5499", 600: "#0C447E", 700: "#09365F" },
        brass: { 200: "#BFE3DB", 300: "#7FBFA9", 400: "#3E9C85", 500: "#379A8B", 600: "#0E7C6B", 700: "#0B5C50" },
        sage: { 200: "#BEE3D2", 300: "#7FBF9E", 400: "#4C9A74", 500: "#2E7D5B", 600: "#226048", 700: "#1A4A38" },
        clay: { 300: "#E5A09B", 400: "#D96C66", 500: "#B3342C", 600: "#8F2A23" },
        white: "#FFF9F2",
        black: "#1A1714",
        ink: "#1A1714",
        slate: { 300: "#CFCDBF", 400: "#A8A59A", 500: "#8B897E", 600: "#6E6C64", 700: "#4C4A43", 800: "#2E2E29", 900: "#22231F" },
      }
    },
  },
  plugins: [],
}
