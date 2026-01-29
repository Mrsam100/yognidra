/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        neural: {
          50: '#f0f0ff',
          100: '#c8c8ff',
          200: '#9d9dff',
          300: '#7070ff',
          400: '#4a4aff',
          500: '#3333cc',
          600: '#2a2a99',
          700: '#1e1e66',
          800: '#121233',
          900: '#0a0a1a',
          950: '#050510',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(100, 100, 255, 0.15)' },
          '100%': { boxShadow: '0 0 40px rgba(100, 100, 255, 0.3)' },
        },
      },
    },
  },
  plugins: [],
};
