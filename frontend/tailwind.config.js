/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: { 
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
      customblue: '#32589E',
      cutomgrey: '#D9D9D9',
    },
    },
  },
  plugins: [],
}

