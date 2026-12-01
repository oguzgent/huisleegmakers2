/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eff4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#6090fa',
          500: '#3b6ff6',
          600: '#1e40af',
          700: '#1a3799',
          800: '#1b2f80',
          900: '#1c2b67',
          950: '#141c3f',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
