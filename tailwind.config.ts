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
        airbnb: {
          brand: "#FF385C",
          "brand-dark": "#D70466",
          dark: "#222222",
          gray: "#717171",
          light: "#F7F7F7",
          border: "#DDDDDD",
          "border-light": "#EBEBEB",
        },
      },
      maxWidth: {
        listing: "1128px",
        "listing-wide": "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
