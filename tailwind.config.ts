import type { Config } from "tailwindcss";

const config: Config = {
  // 👇 This makes dark mode follow the SYSTEM theme (no toggle needed)
  darkMode: "media",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#FF5656",       // ✅ Primary Header Red
          redDark: "#E64545",   // ✅ Hover / Footer
          redSoft: "#FFE3E3",   // ✅ Soft section background
          yellow: "#FFC83D",   // ✅ Accent Yellow (badges, tags, highlights)
          text: "#1A1A1A",      // ✅ Main text
          muted: "#6B6B6B",    // ✅ Secondary text
          border: "#E5E5E5",   // ✅ Borders
          white: "#FFFFFF",   // ✅ Cards, contrast
        },
      },
    },
  },
  plugins: [],
};

export default config;
