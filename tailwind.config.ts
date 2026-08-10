import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        "paper-light": "rgb(var(--paper-light) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        rust: "rgb(var(--rust) / <alpha-value>)",
        moss: "rgb(var(--moss) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
      },
      boxShadow: {
        book: "0 28px 55px rgba(20, 32, 38, .20), -9px 11px 0 rgba(20, 32, 38, .06)",
      },
    },
  },
  plugins: [],
};

export default config;
