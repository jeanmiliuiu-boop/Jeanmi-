/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warn-color': '#faad14',
        'info-color': '#13C2C2',
      }
    },
  },
  plugins: [],
}

