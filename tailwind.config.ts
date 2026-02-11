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
        background: "var(--color-bg)",
        foreground: "var(--color-fg)",
        accent: "var(--color-accent)",
        "accent-gold": "var(--color-accent-gold)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        paper: "var(--color-paper)",
      },
      fontFamily: {
        display: "var(--font-fraunces)",
        body: "var(--font-inter)",
      },
      boxShadow: {
        paper: "var(--shadow-paper)",
        "paper-hover": "var(--shadow-paper-hover)",
        polaroid: "var(--shadow-polaroid)",
        "polaroid-hover": "var(--shadow-polaroid-hover)",
      },
    },
  },
  plugins: [],
};

export default config;
