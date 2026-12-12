import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { accent: "rgb(var(--accent) / <alpha-value>)", ink: "rgb(var(--bg) / <alpha-value>)", panel: "rgb(var(--panel) / <alpha-value>)" },
    fontFamily: { sans: ["var(--font-body)"], mono: ["var(--font-mono)"], display: ["var(--font-display)"] },
  } },
} satisfies Config;
