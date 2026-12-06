import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAF7F2",
        foreground: "#1C1917",
        surface: {
          DEFAULT: "#F3EFE7",
          elevated: "rgba(255, 255, 255, 0.8)",
        },
        accent: {
          violet: "#6D28D9",
          cyan: "#0891B2",
          pink: "#DB2777",
          bronze: "#92400E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: [
          "var(--font-space-grotesk)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      boxShadow: {
        "glow-violet": "0 12px 32px rgba(109, 40, 217, 0.16)",
        "glow-cyan": "0 12px 32px rgba(8, 145, 178, 0.16)",
        "glow-pink": "0 12px 32px rgba(219, 39, 119, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
