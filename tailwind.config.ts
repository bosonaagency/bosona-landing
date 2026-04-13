import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0B0D10",
          800: "#17191D",
          700: "#2A2F36",
          600: "#424852",
          500: "#5C636D",
          400: "#8A919B",
          300: "#B8BEC6",
          200: "#D6DAE0",
          100: "#ECEEF1",
          "050": "#F4F5F7",
        },
        paper: "#FAFAF8",
        accent: {
          DEFAULT: "#3D5A80",
          ink: "#2B4060",
          soft: "#E8EDF4",
        },
        semantic: {
          success: "#1F7A3A",
          "success-soft": "#E6F3EA",
          warn: "#B5740E",
          "warn-soft": "#FAEFD9",
          danger: "#B42318",
          "danger-soft": "#FCECEA",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter-tight)", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "display-1": ["64px", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-2": ["48px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        content: "1200px",
      },
      spacing: {
        "section-y": "96px",
        "section-y-sm": "64px",
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
        lg: "10px",
        xl: "14px",
      },
      boxShadow: {
        whisper: "0 1px 2px rgba(11,13,16,.04), 0 1px 1px rgba(11,13,16,.03)",
        lift: "0 8px 24px -12px rgba(11,13,16,.10), 0 2px 6px -3px rgba(11,13,16,.06)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.2, 0, 0, 1)",
      },
      keyframes: {
        "status-pulse": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.85)" },
        },
      },
      animation: {
        "status-pulse": "status-pulse 2.2s cubic-bezier(0.2, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
