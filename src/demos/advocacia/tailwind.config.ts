import type { Config } from "tailwindcss";

/** Tema só desta demonstração, separado do tema do portfólio. */
export default {
  content: ["./src/demos/advocacia/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#12203F", soft: "#1D2F57" },
        manila: { DEFAULT: "#E3C588", dark: "#C9A45C", light: "#F1DFB8" },
        mist: "#EEF1F6",
        slate: "#4E5A73",
      },
      fontFamily: {
        display: ["Faustina", "Georgia", "serif"],
        sans: ['"Instrument Sans"', "system-ui", "sans-serif"],
      },
      keyframes: {
        sheet: { from: { transform: "translateY(18px)" }, to: { transform: "translateY(0)" } },
      },
      animation: { sheet: "sheet 260ms cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
} satisfies Config;
