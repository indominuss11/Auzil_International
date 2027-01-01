import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#181F1C",
          50: "#EEF0EE",
          100: "#DBDFDC",
          400: "#57615C",
          700: "#232B27",
          900: "#181F1C",
        },
        charcoal: "#232823",
        ivory: "#F4F5F2",
        stone: {
          DEFAULT: "#83887F",
          100: "#EEF0EB",
          200: "#DFE2DA",
          300: "#C7CCC1",
          400: "#9BA196",
          500: "#6B7168",
          600: "#565C54",
          700: "#3F453E",
          800: "#2C312B",
          900: "#1E221D",
        },
        // Single accent. Used for buttons, links, active states and the CTA band.
        sage: {
          DEFAULT: "#4F7A61",
          600: "#436A53",
          700: "#3D6049",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        sans: ["var(--font-body)", "Arial", "sans-serif"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      keyframes: {
        "logo-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "logo-scroll-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "logo-scroll": "logo-scroll 40s linear infinite",
        "logo-scroll-reverse": "logo-scroll-reverse 48s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
