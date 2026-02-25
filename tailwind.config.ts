import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        head: ["Inter", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      colors: {
        green: {
          DEFAULT: "#00b66b",
          bg: "#e5f8ef",
          badge: "#ccffe6",
          hover: "#009a5a",
        },
        text: {
          main: "#212121",
          dark: "#424242",
          mid: "#616161",
          light: "#757575",
          hint: "#9e9e9e",
        },
        border: "#e0e0e0",
        "bg-light": "#f5f5f5",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        pill: "120px",
      },
    },
  },
  plugins: [],
};
export default config;
