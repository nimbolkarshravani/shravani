import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F1E8",
        pink: "#FF2D87",
        acid: "#D4FF3D",
        ink: "#1A1614",
      },
      fontFamily: {
        fraunces: ["Fraunces", "serif"],
        inter:    ["Inter", "sans-serif"],
        patrick:  ["Patrick Hand", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
