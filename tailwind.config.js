/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#17191c",
        ash: "#5d6065",
        line: "#d9d9d7",
        mist: "#f3f3f2",
        stone: "#e4e3e1",
        oxblood: "#7a2230",
      },
      fontFamily: {
        sans: ['"Red Hat Text Variable"', "system-ui", "sans-serif"],
        display: ['"Red Hat Display Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
