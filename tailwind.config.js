/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: {
    burgundy: '#5B2029',
    wine: '#762F3B',
    cream: '#F5F1EC',
    beige: '#E9D8CA',
    muted: '#77736F',
    charcoal: '#33302F'
  }, fontFamily: { sans: ['Inter', 'sans-serif'] } } },
  plugins: []
}