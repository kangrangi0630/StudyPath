/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4F46E5',
          soft: '#EEF0FF',
          deep: '#3730A3',
          light: '#A5B4FC',
        },
        ai: {
          DEFAULT: '#7C3AED',
          soft: '#F4EEFF',
        },
        ink: '#0F172A',
        canvas: '#F4F5FA',
        streak: '#F97316',
      },
      minHeight: { touch: '44px' },
      minWidth: { touch: '44px' },
    },
  },
  plugins: [],
};
