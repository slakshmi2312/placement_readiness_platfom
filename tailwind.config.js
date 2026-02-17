/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(67, 56, 202)', // hsl(245, 58%, 51%) converted to RGB
          dark: 'rgb(55, 48, 163)',   // hsl(245, 58%, 41%)
          light: 'rgb(99, 102, 241)', // hsl(245, 58%, 61%)
        },
      },
    },
  },
  plugins: [],
}
