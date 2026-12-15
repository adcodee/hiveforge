import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        field: "var(--field)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        gold: "var(--gold)",
        "gold-fill": "var(--gold-fill)",
        "gold-ink": "var(--gold-ink)",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-atkinson)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
