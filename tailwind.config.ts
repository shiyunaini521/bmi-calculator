import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["Orbitron", "monospace"],
      },
      colors: {
        brand: {
          pink: "#d45cff",
          purple: "#8b5cf6",
          light: "#f0a8ff",
        },
      },
    },
  },
  plugins: [],
};
export default config;
