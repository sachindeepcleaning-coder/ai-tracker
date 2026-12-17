/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Archivo","system-ui","sans-serif"], mono: ["JetBrains Mono","monospace"] },
      // Colors resolve through CSS variables (src/index.css) so the
      // [data-theme="dark"] palette flips every utility, incl. /opacity ones.
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        card: "rgb(var(--c-card) / <alpha-value>)",
        surf: "rgb(var(--c-surf) / <alpha-value>)",
        border: "rgb(var(--c-ink) / 0.13)",
        primary: "rgb(var(--c-signal-500) / <alpha-value>)",
        signal: { 200: "rgb(var(--c-signal-200) / <alpha-value>)", 300: "rgb(var(--c-signal-300) / <alpha-value>)", 400: "rgb(var(--c-signal-400) / <alpha-value>)", 500: "rgb(var(--c-signal-500) / <alpha-value>)", 600: "rgb(var(--c-signal-600) / <alpha-value>)", 700: "rgb(var(--c-signal-700) / <alpha-value>)" },
        brass: { 200: "rgb(var(--c-brass-200) / <alpha-value>)", 300: "rgb(var(--c-brass-300) / <alpha-value>)", 400: "rgb(var(--c-brass-400) / <alpha-value>)", 500: "rgb(var(--c-brass-500) / <alpha-value>)", 600: "rgb(var(--c-brass-600) / <alpha-value>)", 700: "rgb(var(--c-brass-700) / <alpha-value>)" },
        sage: { 200: "rgb(var(--c-sage-200) / <alpha-value>)", 300: "rgb(var(--c-sage-300) / <alpha-value>)", 400: "rgb(var(--c-sage-400) / <alpha-value>)", 500: "rgb(var(--c-sage-500) / <alpha-value>)", 600: "rgb(var(--c-sage-600) / <alpha-value>)", 700: "rgb(var(--c-sage-700) / <alpha-value>)" },
        clay: { 300: "rgb(var(--c-clay-300) / <alpha-value>)", 400: "rgb(var(--c-clay-400) / <alpha-value>)", 500: "rgb(var(--c-clay-500) / <alpha-value>)", 600: "rgb(var(--c-clay-600) / <alpha-value>)" },
        white: "rgb(var(--c-white) / <alpha-value>)",
        black: "rgb(var(--c-black) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        slate: { 300: "rgb(var(--c-slate-300) / <alpha-value>)", 400: "rgb(var(--c-slate-400) / <alpha-value>)", 500: "rgb(var(--c-slate-500) / <alpha-value>)", 600: "rgb(var(--c-slate-600) / <alpha-value>)", 700: "rgb(var(--c-slate-700) / <alpha-value>)", 800: "rgb(var(--c-slate-800) / <alpha-value>)", 900: "rgb(var(--c-slate-900) / <alpha-value>)" },
      }
    },
  },
  plugins: [],
}
