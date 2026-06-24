import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#e8eef5",
          100: "#c5d4e5",
          700: "#1a3a5c",
          800: "#122b46",
          900: "#0d2035",
        },
        sand: {
          50: "#fdf8ef",
          100: "#f5ecd7",
          200: "#e8d5b0",
          300: "#d4b87a",
        },
        coral: {
          400: "#f0825a",
          500: "#e8693a",
          600: "#d4522a",
        },
        teal: {
          400: "#3ab5a6",
          500: "#2a9d8f",
          600: "#1f7a6e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
