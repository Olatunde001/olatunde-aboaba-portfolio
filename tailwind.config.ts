import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10243A",
        navy: "#142B4A",
        teal: "#159A9C",
        amber: "#F2A93B",
        paper: "#F5F7FA"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 36, 58, 0.09)"
      }
    }
  },
  plugins: []
};

export default config;
