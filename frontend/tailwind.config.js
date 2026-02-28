/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "oklch(var(--background) / <alpha-value>)",
        foreground: "oklch(var(--foreground) / <alpha-value>)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        navy: {
          50: "#e8edf5",
          100: "#c5d0e6",
          200: "#9fb0d4",
          300: "#7890c2",
          400: "#5a78b5",
          500: "#3c60a8",
          600: "#2e4f8f",
          700: "#1e3a72",
          800: "#122554",
          900: "#0A1628",
          950: "#060e1a",
        },
        teal: {
          50: "#e0faf7",
          100: "#b3f3ec",
          200: "#80ebe0",
          300: "#4de3d4",
          400: "#26d9c9",
          500: "#00C9B1",
          600: "#00a896",
          700: "#00877a",
          800: "#00665e",
          900: "#004540",
        },
        gold: {
          50: "#fefbe8",
          100: "#fdf5c3",
          200: "#fbed8a",
          300: "#f9e04f",
          400: "#F5C842",
          500: "#e8b020",
          600: "#c98a0e",
          700: "#a36510",
          800: "#864f14",
          900: "#714215",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        heading: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        card: "0 2px 12px rgba(10, 22, 40, 0.08)",
        "card-hover": "0 8px 30px rgba(10, 22, 40, 0.15)",
        modal: "0 20px 60px rgba(10, 22, 40, 0.2)",
        glow: "0 0 20px rgba(0, 201, 177, 0.3)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};
