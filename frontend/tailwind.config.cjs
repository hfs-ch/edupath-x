/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      colors: {
        "edux-bg": "#020617",
        "edux-panel": "rgba(15,23,42,0.85)",
        "edux-accent": "#38bdf8",
        "edux-accent-soft": "#0f172a",
      },
      boxShadow: {
        "glow-soft": "0 0 40px rgba(56,189,248,0.25)",
        "glow-strong": "0 0 60px rgba(56,189,248,0.35)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

