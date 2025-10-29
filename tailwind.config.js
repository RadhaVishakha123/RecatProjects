import { Config } from "tailwindcss/plugin";// tailwind.config.ts
const Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode:"class",
  theme: {
    extend: {},
  },
  plugins: [],
};

export default Config;
