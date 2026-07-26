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
        paper: "#f2efe8",
        ink: "#142026",
        rust: "#9f4937",
        moss: "#485d50",
        sand: "#d9d0c1",
      },
      boxShadow: {
        book: "0 28px 55px rgba(20, 32, 38, .20), -9px 11px 0 rgba(20, 32, 38, .06)",
      },
    },
  },
  plugins: [],
};

export default config;
