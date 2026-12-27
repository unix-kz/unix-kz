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
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          '"Noto Sans"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          '"SF Mono"',
          "Menlo",
          "Consolas",
          '"Liberation Mono"',
          "monospace",
        ],
      },
      colors: {
        gh: {
          green: "#238636",
          "green-hover": "#2ea043",
          "green-light": "#1f883d",
          "green-light-hover": "#1a7f37",
          blue: "#58a6ff",
          "blue-light": "#0969da",
          purple: "#8957e5",
          "purple-fg": "#a371f7",
          "purple-light": "#8250df",
        },
      },
    },
  },
  plugins: [],
};

export default config;
