import type { Config } from "tailwindcss";

/** Tema só desta demonstração. O azul é o do giz de linha, usado para marcar cortes na madeira. */
export default {
  content: ["./src/demos/marcenaria/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12161F",
        body: "#454C59",
        line: "#C9D0DB",
        mist: "#EAEEF4",
        chalk: { DEFAULT: "#1B45C4", dark: "#133396" },
      },
      fontFamily: { sans: ['"Schibsted Grotesk"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
