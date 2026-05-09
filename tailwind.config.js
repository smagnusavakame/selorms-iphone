/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // SF Pro is Apple-licensed; Inter is the closest open substitute.
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        rounded: [
          "ui-rounded",
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "sans-serif",
        ],
      },
      colors: {
        // iOS system colors
        ios: {
          blue: "#0A84FF",
          green: "#30D158",
          indigo: "#5E5CE6",
          orange: "#FF9F0A",
          pink: "#FF375F",
          purple: "#BF5AF2",
          red: "#FF453A",
          teal: "#64D2FF",
          yellow: "#FFD60A",
          gray: "#8E8E93",
        },
      },
      borderRadius: {
        // iOS app icon radius is ~22.5% of icon size — for 60px icon ≈ 13.5px
        squircle: "22.5%",
      },
      backdropBlur: {
        ios: "20px",
      },
      animation: {
        "lock-up": "lockUp 0.6s cubic-bezier(0.32, 0.72, 0, 1) forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "icon-pop": "iconPop 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards",
      },
      keyframes: {
        lockUp: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(-100%)", opacity: "0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        iconPop: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "60%": { transform: "scale(1.05)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
