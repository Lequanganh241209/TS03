import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(252, 211, 77)',
        secondary: 'rgb(217, 70, 239)',
        accent: 'rgb(14, 165, 233)',
        background: 'rgb(31, 41, 55)',
        foreground: 'rgb(243, 244, 246)'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
};

export default config;