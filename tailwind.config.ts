import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{mdx,yml,yaml}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#121212",
        paper: "#f7f5f1",
        card: "#ffffff",
        line: "#e4dfd7",
        mute: "#6f6a63",
        fog: "#a4a4a4",
        accent: "#a50074",
        "accent-soft": "#f6e6f2",
        orange: "#e63811",
        amber: "#f59007",
        pink: "#d75bc5",
        cream: "#efeae1",
        night: "#0b0b0b",
      },
      boxShadow: {
        soft: "0 24px 60px rgba(18, 18, 18, 0.08)",
        lift: "0 18px 40px rgba(18, 18, 18, 0.12)",
        line: "0 1px 0 0 #e4dfd7",
      },
      borderRadius: {
        card: "2px",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      maxWidth: {
        shell: "1440px",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
