module.exports = {
  content: ["./**/*.html", "config.toml"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        warmgray: {
          700: "#2f3335",
          800: "#1e2022",
          900: "#181a1b",
        },
        paperi: "#f7f5ee",
        salvia: "#e9eee2",
        hiekka: "#eee8da",
        metsa: "#193f33",
      },
    },
  },
  variants: {},
  plugins: [require("@tailwindcss/typography")],
};