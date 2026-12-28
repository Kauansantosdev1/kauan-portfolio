import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}", "!./src/demos/**"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        surface: "#111111",
        muted: "#A1A1AA",
        accent: {
          DEFAULT: "#22D3EE",
          soft: "#67E8F9",
          deep: "#0891B2",
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
