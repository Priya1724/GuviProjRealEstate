/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef5ff',
          100: '#dae8ff',
          200: '#bed6ff',
          300: '#92bbff',
          400: '#5f95ff',
          500: '#3b6def',
          600: '#284fde',
          700: '#1f3fc0',
          800: '#1d379b',
          900: '#1c327d'
        }
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(15, 23, 42, 0.25)'
      }
    }
  },
  plugins: []
};
