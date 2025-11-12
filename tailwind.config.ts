import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brand: {
          50: "#fdf8f6",
          100: "#f8e5db",
          200: "#f0c6b3",
          300: "#e4a184",
          400: "#d57a55",
          500: "#bc5b35",
          600: "#984427",
          700: "#73321f",
          800: "#4f2216",
          900: "#2e120c"
        }
      }
    }
  },
  plugins: []
};

export default config;
