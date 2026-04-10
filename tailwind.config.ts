import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          50: '#F7F7F7',
          100: '#E8E8E8',
          200: '#C8C8C8',
          300: '#A0A0A0',
          400: '#707070',
          500: '#4A4A4A',
          600: '#2E2E2E',
          700: '#1E1E1E',
          800: '#141414',
          900: '#0A0A0A',
        },
        volt: {
          DEFAULT: '#CBFF4D',
          dark: '#A8D940',
          dim: 'rgba(203,255,77,0.15)',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease forwards',
        shimmer: 'shimmer 1.6s linear infinite',
        'scale-in': 'scale-in 0.2s ease forwards',
      },
    },
  },
  plugins: [],
};

export default config;
