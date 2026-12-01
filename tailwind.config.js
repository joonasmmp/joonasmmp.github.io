module.exports = {
  content: ["./**/*.html", "config.toml"],
  darkMode: "class",
  safelist: [
    "bg-harmaa",
    "bg-sininen",
    "hover:bg-sininen-2",
    "bg-paperi",
    "bg-salvia",
    "bg-hiekka",
    "bg-metsa",
  ],
  theme: {
    extend: {
      colors: {
        warmgray: {
          700: "#2f3335",
          800: "#1e2022",
          900: "#181a1b",
        },
        harmaa: "#edeff1",
        sininen: "#0076a1",
        "sininen-2": "#009ad6",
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