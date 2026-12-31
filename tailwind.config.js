/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF8ED',
        butter: '#FFE8A3',
        blush: '#F8DDE1',
        rose: '#D99AA7',
        terracotta: '#C9785D',
        burgundy: '#713D4B',
        sage: '#A8B59A',
        sunset: '#F3AD75',
        ink: '#4A2C35',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        hand: ['"Caveat"', '"Dancing Script"', 'cursive'],
        script: ['"Dancing Script"', '"Caveat"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        bengali: ['"Noto Serif Bengali"', '"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        paper: '0 10px 30px -12px rgba(113, 61, 75, 0.16), 0 2px 8px rgba(113, 61, 75, 0.06)',
        polaroid: '0 14px 30px -10px rgba(74, 44, 53, 0.22), 0 4px 10px rgba(74, 44, 53, 0.08)',
        warm: '0 20px 50px -20px rgba(201, 120, 93, 0.32)',
      },
    },
  },
  plugins: [],
};
