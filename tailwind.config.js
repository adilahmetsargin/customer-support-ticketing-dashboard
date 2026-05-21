/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17202a',
        cloud: '#f6f8fb',
        line: '#d9e0ea',
        brand: '#256f7c',
        mint: '#2f9e8f',
        amber: '#c7791b',
        rose: '#c24152',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(23, 32, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
