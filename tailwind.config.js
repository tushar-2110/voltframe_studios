/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070f',
        neon: '#2ef5c4',
        punch: '#ff6b6b',
        haze: '#9fb4ff'
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(46, 245, 196, 0.35)'
      }
    },
  },
  plugins: [],
}
