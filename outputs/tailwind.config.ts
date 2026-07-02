import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        kiitos: {
          blue: "#3B82F6",
          ink: "#050505",
          graphite: "#111113",
          mist: "#F5F5F7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(15, 23, 42, 0.08)",
        blue: "0 24px 90px rgba(59, 130, 246, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
