import type { Config } from "tailwindcss";

/** Tema só desta demonstração, separado do tema do portfólio. */
export default {
  content: ["./src/demos/advocacia/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24282B",
        body: "#53595E",
        line: "#D5D8DA",
        fog: "#F1F2F3",
        /* Vermelho rubi: a cor do Direito no Brasil. */
        ruby: { DEFAULT: "#7A1528", dark: "#5C0E1D" },
      },
      fontFamily: {
        display: ['"STIX Two Text"', "Georgia", "serif"],
        sans: ['"Public Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
