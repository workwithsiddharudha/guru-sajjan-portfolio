/** @type {import('tailwindcss').Config} */
module.exports = {
  // Class-based dark mode lets our theme switcher toggle .dark on <html>
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/config/**/*.{js,jsx}",
    "./src/data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        // Monochrome + Restrained Electric Blue Palette
        surface: {
          light: "#FAFAFA",
          lightCard: "#FFFFFF",
          lightSubtle: "#F4F4F5",
          dark: "#09090B",
          darkCard: "#111114",
          darkSubtle: "#18181B",
        },
        ink: {
          light: "#0A0A0C",
          lightMuted: "#52525B",
          dark: "#F4F4F5",
          darkMuted: "#A1A1AA",
        },
        accent: {
          DEFAULT: "#0071E3", // Apple-inspired electric blue
          hover: "#005BB5",
          soft: "rgba(0, 113, 227, 0.10)",
          dark: "#2997FF",
          darkHover: "#4DA8FF",
          darkSoft: "rgba(41, 151, 255, 0.14)",
        },
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.04)",
        "subtle-dark": "0 1px 2px rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.35)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};
