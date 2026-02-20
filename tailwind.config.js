const path = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, "src/**/*.{html,ts}"),
  ],
  theme: {
    extend: {
      colors: {
        main: "#0a0a2e",
        surface: "#1a1a4e",
        primary: "#4169ff",
        accent: "#8b5cf6",
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        muted: "#94a3b8",
        dim: "#64748b",
      }
    },
  },
  plugins: [],
}

