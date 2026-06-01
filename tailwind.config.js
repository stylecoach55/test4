/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#3B0A57',
          purple: '#5B21B6',
          lavender: '#A78BFA',
          light: '#F7F7FB',
          dark: '#111827',
          gray: '#6B7280',
        },
      },
      boxShadow: {
        soft: '0 18px 45px rgba(59, 10, 87, 0.10)',
        card: '0 14px 34px rgba(17, 24, 39, 0.08)',
      },
      fontFamily: {
        sans: ['Pretendard', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
