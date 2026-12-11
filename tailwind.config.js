/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#9E472A',
        'brand-primary-hover': '#7E361E',
        'brand-secondary': '#5C6B4D',
        'bg-primary': '#FAF8F5',
        'bg-surface': '#EFECE8',
        'border-subtle': '#E2DDD7',
        'text-primary': '#1C1C1C',
        'text-secondary': '#5E5A56',
        'accent-gold': '#D99B26',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1296px',
      },
    },
  },
  plugins: [],
};