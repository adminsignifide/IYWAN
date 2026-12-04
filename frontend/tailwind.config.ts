import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#003B64', 50: '#e6eef5', 100: '#c0d6e8', 700: '#0a4a78', 800: '#003B64', 900: '#001a30' },
        aqua: { DEFAULT: '#009DC4', 50: '#e0f4fa', 100: '#b3e6f4', 600: '#00b0d9', 700: '#009DC4' },
        green: { DEFAULT: '#4D9221', 50: '#eef7e8', 100: '#d9ecc7', 600: '#3d7a1a', 700: '#2f5f15' },
        gold: { DEFAULT: '#D4AF37', 50: '#faf5e3', 100: '#f2e7c0', 600: '#b8942a' },
        teal: { DEFAULT: '#007B83', 50: '#e0f2f4', 100: '#b8e0e5', 700: '#005f66' },
        ink: '#0f1b2d',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -8px rgba(0, 59, 100, 0.12)',
        lift: '0 12px 40px -12px rgba(0, 59, 100, 0.25)',
      },
    },
  },
  plugins: [],
} satisfies Config;
