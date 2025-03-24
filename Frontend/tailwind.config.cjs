/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    // Remove the @tailwindcss/forms plugin if you're not using it
    // require('@tailwindcss/forms'),
  ],
} 