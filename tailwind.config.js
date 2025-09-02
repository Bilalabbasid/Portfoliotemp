/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'ai-cyan': {
          DEFAULT: '#06b6d4',
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
        'ai-blue': {
          DEFAULT: '#3b82f6',
          500: '#3b82f6',
          600: '#2563eb'
        },
        'ai-purple': {
          DEFAULT: '#8b5cf6',
          500: '#8b5cf6',
          600: '#7c3aed'
        },
        'ai-slate': {
          DEFAULT: '#0f172a'
        }
      }
    },
  },
  plugins: [],
};
