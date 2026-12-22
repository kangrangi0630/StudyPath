/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // 웹에서 react-native-css-interop이 html의 dark 클래스를 따라가도록 (media면 웹에서 오류)
  darkMode: 'class',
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
        canvas: '#F2F2F7',
        math: '#0D9488',
        streak: '#F97316',
        accent: { DEFAULT: '#FFC53D', soft: '#FFF6DB' },
      },
      minHeight: { touch: '44px' },
      minWidth: { touch: '44px' },
    },
  },
  plugins: [],
};
