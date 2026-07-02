import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Stage-dark surfaces
        stage: {
          950: '#0f1016',
          900: '#15161f',
          800: '#1e202c',
          700: '#2a2d3d',
        },
        // Spotlight accent
        spot: {
          300: '#ffd166',
          400: '#fcbf49',
          500: '#f5a623',
          600: '#d98c1a',
        },
      },
      fontSize: {
        // Presentation-mode sizes
        mega: ['clamp(4rem, 22vw, 16rem)', { lineHeight: '1' }],
        result: ['clamp(1.6rem, 6vw, 3rem)', { lineHeight: '1.15' }],
      },
      animation: {
        'pop-in': 'pop-in 180ms ease-out',
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(6px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
