/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#002671",
          'blue-dark': "#001b52",
          'blue-light': "#EAF0FA",
          'blue-soft': "#103c8c",
          red: "#F04424",
          'red-dark': "#d83415",
          'red-light': "#fee4df",
          bg: "#F4F7FC",
          text: "#17233D",
          'text-secondary': "#667085",
          border: "#D8E0EF",
        }
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Roboto', 'system-ui', '-apple-system', 'sans-serif'],
        register: ['"Courier New"', 'Consolas', 'Menlo', 'monospace'],
        handwritten: ['"Caveat"', '"Segoe Print"', 'cursive'],
      }
    },
  },
  plugins: [],
}

