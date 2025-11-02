/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // <--- THIS LINE is the most important
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
