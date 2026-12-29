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
        navy: {
          DEFAULT: "#10283A",
          midnight: "#0A1B2B",
          deep: "#17364A",
          secondary: "#17364A",
          surface: "#1B4052",
          950: "#071521",
          900: "#10283A",
          800: "#17364A",
          700: "#1B4052",
          600: "#31576A",
        },
        teal: {
          DEFAULT: "#0F766E",
          mint: "#5EEAD4",
          light: "#CCFBF1",
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#0D9488",
          600: "#0F766E",
          700: "#0F766E",
        },
        coral: {
          DEFAULT: "#E96F4B",
          soft: "#FBE9E1",
          dark: "#B64F35",
        },
        surface: {
          DEFAULT: "#F6F5F0",
          dark: "#1B4052",
        },
        ink: {
          DEFAULT: "#142235",
          body: "#46566A",
          muted: "#64748B",
        },
        line: {
          light: "#E6E4DD",
        },
      },
      fontFamily: {
        heading: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(16, 40, 58, 0.07), 0 1px 4px rgba(16, 40, 58, 0.04)",
        card: "0 20px 50px -18px rgba(16, 40, 58, 0.17), 0 3px 8px rgba(16, 40, 58, 0.05)",
        glow: "0 14px 40px -10px rgba(13, 148, 136, 0.35)",
        "dark-card": "0 20px 50px -16px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
