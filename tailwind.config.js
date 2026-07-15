/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f3f0ff',
          100: '#e9e3ff',
          200: '#d6cbff',
          300: '#baa8ff',
          400: '#9b7cff',
          500: '#7c5af6',
          600: '#6b3de8',
          700: '#5a2dd4',
          800: '#4b26ae',
          900: '#3f218d',
        },
        safespace: {
          purple: '#7B6EF6',
          'purple-light': '#9D93F8',
          'purple-pale': '#EDE9FE',
          'purple-bg': '#F3F0FF',
          pink: '#E87B9C',
          bg: '#F4F3FA',
          sidebar: '#FFFFFF',
          card: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(123, 110, 246, 0.08)',
        'card-md': '0 4px 20px rgba(123, 110, 246, 0.12)',
        nav: '0 1px 0 rgba(0,0,0,0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
