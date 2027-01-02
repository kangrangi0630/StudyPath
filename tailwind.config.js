/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // 웹에서 react-native-css-interop이 html의 dark 클래스를 따라가도록 (media면 웹에서 오류)
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // theme.ts의 colors와 같은 값 (먹색 중심, 2027-01-02)
        brand: {
          DEFAULT: '#1D222C',
          soft: '#ECEEF2',
          deep: '#000000',
          light: '#8B95A1',
        },
        ai: {
          DEFAULT: '#6B4FD8',
          soft: '#F1EDFC',
        },
        ink: '#14161B',
        // 차가운 회색 (탐구모아와 같은 값): 어두운 화면 바탕 950, 카드 900, 선 800
        neutral: {
          50: '#F7F8FA',
          100: '#F0F1F4',
          200: '#E8EAEE',
          300: '#D3D7DE',
          400: '#A3A9B5',
          500: '#858C99',
          600: '#5C6370',
          700: '#3A3F48',
          800: '#2B2E35',
          900: '#1A1C21',
          950: '#0E0F12',
        },
        canvas: '#F3F4F6',
        line: '#E8EAEE',
        math: '#09736A',
        streak: '#E8743B',
        accent: { DEFAULT: '#E0A526', soft: '#FBF3E1' },
      },
      fontFamily: { sans: ['Pretendard'] },
      minHeight: { touch: '44px' },
      minWidth: { touch: '44px' },
    },
  },
  plugins: [],
};
