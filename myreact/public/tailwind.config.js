/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"], // scans your files
  theme: {
    extend: {
      colors: {
        primary: "#016a69",     // Univa green
        secondary: "#FFBB00",   // highlight yellow
        grayLight: "#f7f9fc",   // background gray
      },
    },
  },
  plugins: [],
};
