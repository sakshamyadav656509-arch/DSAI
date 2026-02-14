import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ytbg: "#0f0f0f",
        ytpanel: "#181818",
        ytsubtle: "#272727"
      }
    }
  },
  plugins: []
};

export default config;
