/** @type {import('tailwindcss').Config} */
export default {
  // Parte 1: a diretiva content aponta pra pasta src (e o index.html)
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Trebuchet MS"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        display: ['Georgia', '"Times New Roman"', 'serif'],
      },
      colors: {
        ink: '#12263a',
        mist: '#e6eef0',
      },
    },
  },
  plugins: [],
}
