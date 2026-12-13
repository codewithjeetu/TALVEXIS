/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f5fa',
          100: '#dce7f4',
          200: '#bacfe8',
          300: '#8badd6',
          400: '#5683bd',
          500: '#33619f',
          600: '#224a82',
          700: '#183666',
          800: '#102547',
          900: '#0a1931',
          950: '#061022',
        },
        teal: {
          50: '#effefa',
          100: '#c7fff4',
          200: '#90ffeb',
          300: '#51f7de',
          400: '#1de4cb',
          500: '#00c9b4',
          600: '#00a396',
          700: '#058279',
          800: '#0a6761',
          900: '#0d5550',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
