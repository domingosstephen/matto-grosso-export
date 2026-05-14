import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fdf9ef",
          100: "#faf0d5",
          200: "#f4deaa",
          300: "#edc974",
          400: "#e5ad3e",
          500: "#C8A24D",
          600: "#b8882a",
          700: "#996824",
          800: "#7d5323",
          900: "#67451f",
        },
        forest: {
          50: "#edf5f0",
          100: "#d3e8da",
          200: "#a9d1b8",
          300: "#74b38e",
          400: "#2E7D32",
          500: "#1b6b28",
          600: "#0f5a20",
          700: "#0B3D2E",
          800: "#092e22",
          900: "#071f18",
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)"],
        body: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
};
export default config;
