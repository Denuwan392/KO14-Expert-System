/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,html}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#101215",
          900: "#171B20",
          800: "#20242A",
          700: "#292E35",
          600: "#353B42",
          500: "#4A5159",
          400: "#727C88",
          300: "#A1A8B1",
          200: "#C7CCD2",
          100: "#F2F0EB",
        },
        bronze: {
          DEFAULT: "#C69B65",
          light: "#DDB685",
          dark: "#8F6E45",
        },
        ivory: {
          DEFAULT: "#F7F4EE",
          warm: "#EDE7DA",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Noto Sans Sinhala"', "system-ui", "sans-serif"],
        body: ["Inter", '"Noto Sans Sinhala"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', '"Noto Sans Sinhala"', "ui-monospace", "monospace"],
        sinhala: ['"Noto Sans Sinhala"', "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
