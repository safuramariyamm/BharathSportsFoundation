import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0F172A", light: "#1E293B", lighter: "#334155" },
        lime: { DEFAULT: "#84CC16", dark: "#65A30D", light: "#BEF264" },
        gold: { DEFAULT: "#F59E0B", dark: "#D97706", light: "#FCD34D" },
        bg: "#FAFAFA",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
