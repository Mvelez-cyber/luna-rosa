import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Paleta pastel base (femenina, fresca)
        rose: {
          50: "#FFF5F8",
          100: "#FDE6EE",
          200: "#F8CADB",
          300: "#F2A8C2",
          400: "#E885A8",
          500: "#D96690"
        },
        lavender: {
          50: "#F7F3FB",
          100: "#ECE2F4",
          200: "#D9C5E9",
          300: "#C0A3D8"
        },
        cream: {
          50: "#FBF7F1",
          100: "#F5EDE1",
          200: "#ECDFCB"
        },
        mint: {
          100: "#DCEFE6",
          200: "#B7DFCC"
        },
        // Tonos oscuros para contraste
        plum: {
          700: "#4A2B4D",
          800: "#321C36",
          900: "#1E1020"
        },
        ink: {
          800: "#211720",
          900: "#13090F"
        },
        // Acento
        accent: {
          DEFAULT: "#8E3A5C",
          dark: "#5E2340"
        }
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"]
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem"
      },
      boxShadow: {
        soft: "0 8px 30px rgba(74, 43, 77, 0.08)",
        glow: "0 0 0 4px rgba(248, 202, 219, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
