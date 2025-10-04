/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        status: {
          todo: {
            bg: "#eff6ff",
            fg: "#1d4ed8",
            border: "#bfdbfe",
          },
          inprogress: {
            bg: "#fffbeb",
            fg: "#b45309",
            border: "#fde68a",
          },
          done: {
            bg: "#ecfdf5",
            fg: "#047857",
            border: "#a7f3d0",
          },
        },
      },
    },
  },
  plugins: [],
}
