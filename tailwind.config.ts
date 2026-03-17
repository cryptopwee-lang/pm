import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0d1117",
        surface: "#161b22",
        "surface-2": "#21262d",
        border: "#30363d",
        accent: "#7c3aed",
        "accent-light": "#8b5cf6",
        "accent-glow": "rgba(124,58,237,0.15)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(124,58,237,0.25)",
        "glow-sm": "0 0 10px rgba(124,58,237,0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
