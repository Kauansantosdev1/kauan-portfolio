import type { Config } from "tailwindcss";

/** Tema só desta demonstração. Concreto claro, asfalto e o amarelo das placas de trânsito. */
export default {
  content: ["./src/demos/fivem/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        asphalt: "#26282B",
        body: "#4A4E53",
        concrete: "#D5D8D7",
        panel: "#F4F5F4",
        line: "#B9BDBC",
        sign: { DEFAULT: "#F7B500", dark: "#E0A200" },
      },
      fontFamily: {
        display: ['"Barlow Semi Condensed"', "system-ui", "sans-serif"],
        sans: ["Barlow", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
