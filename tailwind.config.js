/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05020a',
        panel: '#0d0714',
        accent: '#c084fc',
      },
      fontFamily: {
        display: ['Helvetica', 'Arial', 'sans-serif'],
        mono2: ['Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
