import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        geist: ["var(--font-geist-sans)", "sans-serif"],
        majesty: ["majesty", "serif"],
      },
      colors: {
        primary: "#1ABC9C",
        secondary: "#2C3E50",
        accent: "#F39C12",
      },
    },
  },
  plugins: [],
};

export default config;
