/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        campaign: {
          deep: '#0C2D5C',
          primary: '#145DA0',
          light: '#45A3E5',
        },
      },
      boxShadow: {
        soft: '0 12px 35px -18px rgba(12, 45, 92, 0.45)',
      },
    },
  },
  plugins: [],
};
