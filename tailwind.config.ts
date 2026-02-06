import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "var(--color-base)",
        surface: "var(--color-surface)",
        ink: "var(--color-ink)",
        accent1: "var(--color-accent-1)",
        accent2: "var(--color-accent-2)",
        accent3: "var(--color-accent-3)"
      },
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        accent: ["var(--font-accent)", "sans-serif"]
      },
      boxShadow: {
        clay: "0 16px 0 0 var(--color-ink)",
        claySoft: "0 10px 30px rgba(11,16,32,0.22)",
        brutal: "6px 6px 0 var(--color-ink)"
      },
      borderRadius: {
        xl2: "1.4rem"
      },
      keyframes: {
        badgePop: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" }
        },
        drift: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
          "100%": { transform: "translateY(0px)" }
        }
      },
      animation: {
        badgePop: "badgePop 300ms ease-out",
        drift: "drift 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
