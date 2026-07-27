import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FCFBF9",
        ink: "#1B1912",
        muted: "#726B5E",
        faint: "#B8B1A2",
        line: "#E7E2D8",
        accent: "#9C7A45",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        wrap: "880px",
      },
    },
  },
  plugins: [],
};
export default config;
