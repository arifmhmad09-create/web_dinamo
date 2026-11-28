/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#171717', dnavy: '#111111', brand: '#B45309',
        lblue: '#FEF3C7', page: '#F7F7F5', ink: '#242424', muted: '#626262',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Sora', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: { soft: '0 8px 30px -12px rgba(23,23,23,.18)' },
    },
  },
  plugins: [],
}
